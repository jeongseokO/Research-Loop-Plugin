"""Run with: python -m unittest discover -s . -p '*_test.py' -v"""

from copy import deepcopy
import hashlib
import importlib.util
import json
from pathlib import Path
import struct
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent
SCRIPT = ROOT / "render-method-figure.py"
EXAMPLE = ROOT.parent / "examples" / "token-selection.json"
MODULE_SPEC = importlib.util.spec_from_file_location("method_figure", SCRIPT)
renderer = importlib.util.module_from_spec(MODULE_SPEC)
MODULE_SPEC.loader.exec_module(renderer)


def minimal():
    return {"schemaVersion": 1, "panels": [{"nodes": [
        {"id": "input", "label": "Input", "kind": "input", "row": 0, "column": 0},
        {"id": "output", "label": "Output", "kind": "output", "row": 0, "column": 1}],
        "edges": [{"source": "input", "target": "output"}]}]}


class ValidationTests(unittest.TestCase):
    def test_import_is_dependency_free(self):
        code = "import importlib.util,sys; s=importlib.util.spec_from_file_location('r',sys.argv[1]); m=importlib.util.module_from_spec(s); s.loader.exec_module(m); assert 'matplotlib' not in sys.modules"
        subprocess.run([sys.executable, "-c", code, str(SCRIPT)], check=True)

    def test_malformed_fields(self):
        mutations = [
            lambda s: s.update(schemaVersion=True),
            lambda s: s.update(width=1e99),
            lambda s: s.update(layout=[]),
            lambda s: s.update(panels=[]),
            lambda s: s.update(caption="This method is better"),
            lambda s: s["panels"][0].update(description="Why this works"),
            lambda s: s["panels"][0]["nodes"][0].update(callout="An explanation"),
            lambda s: s["panels"][0]["nodes"][0].update(row=float("nan")),
            lambda s: s["panels"][0]["nodes"][0].update(column=999),
            lambda s: s["panels"][0]["nodes"][0].update(column=True),
            lambda s: s["panels"][0]["nodes"][0].update(kind=[]),
            lambda s: s["panels"][0]["nodes"][0].update(label="A" * 29),
            lambda s: s["panels"][0]["nodes"][0].update(label="line\nbreak"),
            lambda s: s["panels"][0]["nodes"][0].update(svg="<script>oops</script>"),
            lambda s: s["panels"][0]["nodes"][1].update(column=0),
            lambda s: s["panels"][0]["nodes"][1].update(id="input"),
            lambda s: s["panels"][0]["edges"][0].update(target="missing"),
            lambda s: s["panels"][0]["edges"][0].update(source=[]),
            lambda s: s["panels"][0]["edges"][0].update(dashed="yes"),
            lambda s: s["panels"][0]["edges"][0].update(sourcePort="outside"),
            lambda s: s["panels"][0]["edges"].append({"source": "input", "target": "output"}),
        ]
        for mutation in mutations:
            with self.subTest(mutation=mutation):
                spec = minimal()
                mutation(spec)
                with self.assertRaises(renderer.DiagramError):
                    renderer.validate(spec)

    def test_geometry_rejects_wrong_ports_and_crossings(self):
        spec = minimal()
        spec["panels"][0]["edges"][0]["sourcePort"] = "west"
        with self.assertRaisesRegex(renderer.DiagramError, "ports"):
            renderer.plan(spec)
        spec = minimal()
        spec["panels"][0]["nodes"][1]["column"] = 2
        spec["panels"][0]["nodes"].append({"id": "blocker", "label": "Blocker", "kind": "module", "row": 0, "column": 1})
        spec["panels"][0]["edges"][0]["route"] = "direct"
        with self.assertRaisesRegex(renderer.DiagramError, "crosses a node"):
            renderer.plan(spec)
        spec["panels"][0]["edges"][0]["route"] = "auto"
        self.assertEqual(len(renderer.plan(spec)[0][0][0][0][1]), 4)

    def test_vertical_skip_uses_perpendicular_channel(self):
        panel = minimal()["panels"][0]
        panel["nodes"][1].update(column=0, row=2)
        panel["nodes"].append({"id": "middle", "row": 1, "column": 0, "kind": "module", "label": "Layer"})
        points = renderer.panel_geometry(panel)[0][0][1]
        self.assertEqual(len(points), 4)
        self.assertEqual(points[1][0], points[2][0])
        self.assertFalse(any(renderer.intersects(a, b, panel["nodes"][2]) for a, b in zip(points, points[1:])))

    def test_auto_branch_is_orthogonal_without_cutting_a_node(self):
        spec, _ = renderer.load_spec(EXAMPLE)
        for panel in spec["panels"]:
            for _, points in renderer.panel_geometry(panel)[0]:
                for start, end in zip(points, points[1:]):
                    self.assertTrue(start[0] == end[0] or start[1] == end[1])
                    self.assertFalse(any(renderer.intersects(start, end, node, 0) for node in panel["nodes"]))

    def test_transposed_gate_is_separate_from_the_dashed_residual(self):
        spec, _ = renderer.load_spec(EXAMPLE)
        paths, _ = renderer.panel_geometry(renderer.transpose(spec["panels"][1]))
        by_target = {e["target"]: points for e, points in paths if e["source"] == "features"}
        self.assertNotEqual(by_target["gate"][0], by_target["sum"][0])
        self.assertTrue(renderer.is_branch(*by_target["gate"][:2], paths))

    def test_invalid_input_never_creates_output(self):
        with tempfile.TemporaryDirectory() as temporary:
            base = Path(temporary)
            source, output = base / "bad.json", base / "must-not-exist"
            for contents in ('{"schemaVersion": NaN}', '{"schemaVersion":1,"schemaVersion":1}', '[]', '[', '{"panels":' + '[' * 1500):
                source.write_text(contents)
                result = subprocess.run([sys.executable, str(SCRIPT), str(source), "--output-dir", str(output)], capture_output=True, text=True)
                self.assertEqual(result.returncode, 2, result.stderr)
                self.assertEqual(result.stdout, "")
                self.assertFalse(output.exists())

    def test_route_points_stay_inside_bounds(self):
        spec, _ = renderer.load_spec(EXAMPLE)
        for paths, (xmin, xmax, ymin, ymax) in renderer.plan(spec)[0]:
            for _, points in paths:
                for x, y in points:
                    self.assertLess(xmin + .3, x)
                    self.assertLess(x, xmax - .3)
                    self.assertLess(ymin + .3, y)
                    self.assertLess(y, ymax - .3)

    def test_input_and_canvas_caps_before_render(self):
        with tempfile.TemporaryDirectory() as temporary:
            source = Path(temporary) / "large.json"
            source.write_bytes(b" " * 128_001)
            with self.assertRaisesRegex(renderer.DiagramError, "128 KB"):
                renderer.load_spec(source)
        with patch.object(renderer, "MAX_PIXELS", 1):
            with self.assertRaisesRegex(renderer.DiagramError, "megapixels"):
                renderer.plan(minimal())

    def test_timeout_cleans_parent_staging_and_publishes_nothing(self):
        with tempfile.TemporaryDirectory() as temporary:
            output = Path(temporary) / "output"
            with patch.object(renderer, "run_python", side_effect=renderer.RenderLimitError("timeout")):
                self.assertEqual(renderer.main([str(EXAMPLE), "--output-dir", str(output)]), 2)
            self.assertEqual(list(Path(temporary).iterdir()), [])


class RenderTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        try:
            import matplotlib  # noqa: F401
        except ImportError:
            raise unittest.SkipTest("matplotlib is not installed in this interpreter")

    def run_renderer(self, source, output, *options):
        return subprocess.run([sys.executable, str(SCRIPT), str(source), "--output-dir", str(output), *options], capture_output=True, text=True)

    def test_arrays_are_uniform_and_a_vector_does_not_invent_slots(self):
        import matplotlib
        matplotlib.use("Agg")
        from matplotlib import patches, pyplot as plt
        for kind, lines in (("vector", 2), ("tokens", 5), ("tensor", 7)):
            with self.subTest(kind=kind):
                spec = minimal()
                node = spec["panels"][0]["nodes"][0]
                node.update(kind=kind, label="h (d=512)")
                renderer.validate(spec)
                fig, ax = plt.subplots()
                try:
                    ax.set(xlim=(-2, 2), ylim=(-2, 2))
                    renderer.draw_node(ax, node, patches)
                    self.assertEqual(len(ax.lines), lines)
                    self.assertEqual(len(ax.patches), 0 if kind == "vector" else 2)
                    self.assertEqual(ax.texts[0].get_text(), node["label"])
                finally:
                    plt.close(fig)

    def test_example_exports_and_overwrite(self):
        with tempfile.TemporaryDirectory() as temporary:
            output = Path(temporary) / "export"
            result = self.run_renderer(EXAMPLE, output, "--formats", "png", "pdf", "svg")
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertEqual(result.stderr, "", "Rendering must not emit font or layout warnings")
            manifest = json.loads(result.stdout)
            self.assertEqual(set(manifest["outputs"]), {"sourceJson", "svg", "pdf", "png"})
            for key, item in manifest["outputs"].items():
                data = Path(item["path"]).read_bytes()
                self.assertEqual(item["byteSize"], len(data))
                self.assertEqual(item["sha256"], hashlib.sha256(data).hexdigest())
                if key == "sourceJson":
                    self.assertEqual(data, EXAMPLE.read_bytes())
            png = manifest["outputs"]["png"]
            data = Path(png["path"]).read_bytes()
            self.assertEqual(data[:8], b"\x89PNG\r\n\x1a\n")
            width, height = struct.unpack(">II", data[16:24])
            self.assertEqual((width, height), (png["width"], png["height"]))
            self.assertGreater(width, 1600)
            self.assertGreater(height, 600)
            svg = ET.parse(output / "method-overview.svg")
            text_nodes = svg.findall(".//{http://www.w3.org/2000/svg}text")
            self.assertGreater(len(text_nodes), 15)
            spec = json.loads(EXAMPLE.read_text())
            self.assertNotIn("title", spec)
            labels = [p["title"] for p in spec["panels"]]
            labels += [n["label"] for p in spec["panels"] for n in p["nodes"]]
            labels += [e["label"] for p in spec["panels"] for e in p["edges"] if "label" in e]
            # SVG can split a wrapped label into separate text elements.
            for node in text_nodes:
                fragment = " ".join("".join(node.itertext()).split())
                self.assertTrue(any(fragment in label for label in labels), fragment)
            self.assertTrue((output / "method-overview.pdf").read_bytes().startswith(b"%PDF"))
            snapshot = {p.name: p.read_bytes() for p in output.iterdir()}
            repeat = self.run_renderer(EXAMPLE, output)
            self.assertEqual(repeat.returncode, 2)
            self.assertIn("--overwrite", repeat.stderr)
            self.assertEqual(snapshot, {p.name: p.read_bytes() for p in output.iterdir()})
            self.assertEqual(self.run_renderer(EXAMPLE, output, "--overwrite").returncode, 0)

    def test_paper_reflows_without_rewriting_data_or_miniaturizing_type(self):
        with tempfile.TemporaryDirectory() as temporary:
            for name, mm in (("default", 178), ("narrow", 85)):
                output = Path(temporary) / name
                width = ["--width-mm", str(mm)] if name == "narrow" else []
                result = self.run_renderer(EXAMPLE, output, *width, "--formats", "png", "pdf", "svg")
                self.assertEqual(result.returncode, 0, result.stderr)
                svg = ET.parse(output / "method-overview.svg").getroot()
                self.assertAlmostEqual(float(svg.attrib["width"][:-2]) * 25.4 / 72, mm, places=2)
                self.assertLess(float(svg.attrib["height"][:-2]) * 25.4 / 72, 235)
                labels = list(svg.findall(".//{http://www.w3.org/2000/svg}text"))
                self.assertIn("gate weights", ["".join(t.itertext()) for t in labels])
                for label in labels:
                    size = next(word for word in label.attrib["style"].split() if word.endswith("px"))
                    self.assertGreaterEqual(float(size[:-2]), 6)
                self.assertEqual((output / "method-source.json").read_bytes(), EXAMPLE.read_bytes())
                self.assertIn(b"/FontFile2", (output / "method-overview.pdf").read_bytes())

    def test_invalid_or_overfull_width_is_rejected_before_publication(self):
        with tempfile.TemporaryDirectory() as temporary:
            output = Path(temporary) / "refused"
            for args in (["--width-mm", "nan"], ["--width-mm", "600"], ["--width-mm", "60"],
                         ["--width-mm", "85", "--profile", "presentation"]):
                result = self.run_renderer(EXAMPLE, output, *args)
                self.assertEqual(result.returncode, 2, result.stderr)
                self.assertFalse(output.exists())

    def test_overfull_edge_cannot_hide_a_node_or_line(self):
        with tempfile.TemporaryDirectory() as temporary:
            spec = minimal()
            spec["panels"][0]["edges"][0]["label"] = "W" * 18
            source = Path(temporary) / "label.json"
            source.write_text(json.dumps(spec))
            output = Path(temporary) / "refused"
            result = self.run_renderer(source, output)
            self.assertEqual(result.returncode, 2, result.stderr)
            self.assertIn("clear of nodes", result.stderr)
            self.assertFalse(output.exists())

    def test_literal_text_and_svg_safety(self):
        with tempfile.TemporaryDirectory() as temporary:
            base = Path(temporary)
            spec = minimal()
            spec["panels"][0]["nodes"][0]["label"] = "<script> & $x$"
            source = base / "literal.json"
            source.write_text(json.dumps(spec))
            result = self.run_renderer(source, base / "output", "--formats", "png", "svg")
            self.assertEqual(result.returncode, 0, result.stderr)
            root = ET.parse(base / "output" / "method-overview.svg").getroot()
            texts = ["".join(node.itertext()) for node in root.findall(".//{http://www.w3.org/2000/svg}text")]
            self.assertIn("<script> & $x$", texts)
            for element in root.iter():
                self.assertNotIn(element.tag.split("}")[-1], ("script", "image", "foreignObject", "a"))
                self.assertFalse(any(key.split("}")[-1].startswith("on") for key in element.attrib))

    def test_vertical_layout_and_font_failure(self):
        with tempfile.TemporaryDirectory() as temporary:
            base = Path(temporary)
            spec = minimal()
            spec["layout"] = "vertical"
            spec["panels"].append(deepcopy(spec["panels"][0]))
            source = base / "vertical.json"
            source.write_text(json.dumps(spec))
            result = self.run_renderer(source, base / "vertical")
            self.assertEqual(result.returncode, 0, result.stderr)
            fail = self.run_renderer(source, base / "missing-font", "--font", "Definitely Not An Installed Font 987")
            self.assertEqual(fail.returncode, 2)
            self.assertIn("font", fail.stderr)
            self.assertFalse((base / "missing-font").exists())
            spec["panels"][0]["nodes"][0]["label"] = "한글 입력"
            source.write_text(json.dumps(spec))
            cjk = self.run_renderer(source, base / "cjk-font", "--font", "DejaVu Sans")
            self.assertEqual(cjk.returncode, 2)
            self.assertIn("CJK", cjk.stderr)
            self.assertFalse((base / "cjk-font").exists())

    def test_clipping_fails_without_publishing(self):
        with tempfile.TemporaryDirectory() as temporary:
            base = Path(temporary)
            spec = minimal()
            spec["panels"][0]["nodes"][0].update(kind="operator", label="WWWWWWWW")
            source = base / "oversize-label.json"
            source.write_text(json.dumps(spec))
            result = self.run_renderer(source, base / "output")
            self.assertEqual(result.returncode, 2)
            self.assertIn("too wide", result.stderr)
            self.assertFalse((base / "output").exists())

    def test_default_exports_only_png_and_source(self):
        with tempfile.TemporaryDirectory() as temporary:
            base = Path(temporary)
            source = base / "minimal.json"
            source.write_text(json.dumps(minimal()))
            result = self.run_renderer(source, base / "output")
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertEqual(set(json.loads(result.stdout)["outputs"]), {"png", "sourceJson"})
            self.assertEqual(len(list((base / "output").iterdir())), 2)

    def test_presentation_profile_preserves_source_and_enlarges_vector_labels(self):
        with tempfile.TemporaryDirectory() as temporary:
            base = Path(temporary)
            source = base / "minimal.json"
            source.write_text(json.dumps(minimal()))
            for profile in ("paper", "presentation"):
                result = self.run_renderer(source, base / profile, "--profile", profile, "--formats", "png", "svg")
                self.assertEqual(result.returncode, 0, result.stderr)
                self.assertEqual(json.loads(result.stdout)["profile"], profile)
                self.assertEqual((base / profile / "method-source.json").read_bytes(), source.read_bytes())
            def first_style(profile):
                root = ET.parse(base / profile / "method-overview.svg")
                return root.find(".//{http://www.w3.org/2000/svg}text").attrib["style"]
            self.assertIn("9px", first_style("paper"))
            self.assertIn("13.5px", first_style("presentation"))
            invalid = self.run_renderer(source, base / "invalid", "--profile", "unknown")
            self.assertNotEqual(invalid.returncode, 0)
            self.assertFalse((base / "invalid").exists())


if __name__ == "__main__":
    unittest.main()
