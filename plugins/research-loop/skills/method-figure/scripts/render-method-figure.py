#!/usr/bin/env python3
"""Render bounded method JSON to PNG; opt into editable SVG/PDF when needed."""

import argparse
import json
import os
from pathlib import Path
import re
import sys
import tempfile
import textwrap
import unicodedata
import warnings

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "scripts"))
from render_guard import DEFAULT_TIMEOUT, RenderLimitError, file_metadata, run_python

VERSION = 1
KINDS = {"module", "vector", "tensor", "tokens", "cache", "operator", "input", "output"}
COLORS = {"ink": "#111111", "blue": "#536E91", "teal": "#08695F", "purple": "#8062AF",
          "orange": "#AC5D19", "gray": "#666666"}
PORTS = {"north", "south", "east", "west"}
DX, DY, WIDTH, HEIGHT = 3.5, 2.22, 2.24, 1.16
OUTPUT_NAMES = {"sourceJson": "method-source.json", "svg": "method-overview.svg",
                "pdf": "method-overview.pdf", "png": "method-overview.png"}
MAX_PIXELS = 8_000_000


class DiagramError(ValueError):
    pass


def require(condition, message):
    if not condition:
        raise DiagramError(message)


def fields(value, allowed, required, where):
    require(type(value) is dict, f"{where}: expected an object")
    require(not (set(value) - allowed), f"{where}: unknown fields {sorted(set(value) - allowed)}")
    require(required <= set(value), f"{where}: missing fields {sorted(required - set(value))}")


def short_text(value, limit, where, empty=False):
    require(type(value) is str, f"{where}: expected text")
    require((empty or bool(value.strip())) and len(value) <= limit,
            f"{where}: use {'0' if empty else '1'}–{limit} characters")
    require(not any(unicodedata.category(c).startswith("C") for c in value),
            f"{where}: control characters, line breaks, and hidden formatting are not allowed")


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, f"JSON: duplicate key {key!r}")
        result[key] = value
    return result


def load_spec(path):
    require(path.is_file() and path.stat().st_size <= 128_000, "JSON: use a regular file of at most 128 KB")
    with path.open("rb") as stream:
        raw = stream.read(128_001)
    require(len(raw) <= 128_000, "JSON: maximum input size is 128 KB")
    def nonfinite(value):
        raise DiagramError(f"JSON: non-finite number {value} is not allowed")
    try:
        spec = json.loads(raw.decode("utf-8"), object_pairs_hook=unique_object,
                          parse_constant=nonfinite)
    except (UnicodeDecodeError, json.JSONDecodeError, RecursionError) as error:
        raise DiagramError(f"JSON: invalid UTF-8 or malformed JSON: {error}") from error
    validate(spec)
    return spec, raw


def validate(spec):
    fields(spec, {"schemaVersion", "title", "layout", "panels"},
           {"schemaVersion", "panels"}, "diagram")
    require(type(spec["schemaVersion"]) is int and spec["schemaVersion"] == VERSION,
            "diagram.schemaVersion: expected integer 1")
    require(spec.get("layout", "horizontal") in ("horizontal", "vertical"),
            "diagram.layout: expected horizontal or vertical")
    short_text(spec.get("title", ""), 64, "diagram.title", empty=True)
    require(type(spec["panels"]) is list and 1 <= len(spec["panels"]) <= 4,
            "diagram.panels: use 1–4 panels")
    total = 0
    for pi, panel in enumerate(spec["panels"]):
        where = f"panel[{pi}]"
        fields(panel, {"title", "nodes", "edges"}, {"nodes", "edges"}, where)
        short_text(panel.get("title", ""), 48, f"{where}.title", empty=True)
        require(type(panel["nodes"]) is list and 1 <= len(panel["nodes"]) <= 20,
                f"{where}.nodes: use 1–20 nodes")
        require(type(panel["edges"]) is list and len(panel["edges"]) <= 32,
                f"{where}.edges: use at most 32 edges")
        ids, coordinates, links = set(), set(), set()
        total += len(panel["nodes"])
        for ni, node in enumerate(panel["nodes"]):
            loc = f"{where}.node[{ni}]"
            fields(node, {"id", "label", "kind", "row", "column", "accent"},
                   {"id", "label", "kind", "row", "column"}, loc)
            require(type(node["id"]) is str and re.fullmatch(r"[A-Za-z][A-Za-z0-9_-]{0,39}", node["id"]),
                    f"{loc}.id: use a letter followed by up to 39 letters, digits, _ or -")
            require(node["id"] not in ids, f"{loc}: duplicate node id {node['id']!r}")
            ids.add(node["id"])
            require(type(node["kind"]) is str and node["kind"] in KINDS, f"{loc}.kind: expected {sorted(KINDS)}")
            short_text(node["label"], 8 if node["kind"] == "operator" else 28, f"{loc}.label")
            require(type(node.get("accent", "ink")) is str and node.get("accent", "ink") in COLORS,
                    f"{loc}.accent: expected one of {sorted(COLORS)}")
            for coordinate in ("row", "column"):
                require(type(node[coordinate]) is int and 0 <= node[coordinate] <= 4,
                        f"{loc}.{coordinate}: expected an integer from 0 to 4")
            cell = (node["row"], node["column"])
            require(cell not in coordinates, f"{loc}: duplicate grid coordinate {cell}")
            coordinates.add(cell)
        for ei, edge in enumerate(panel["edges"]):
            loc = f"{where}.edge[{ei}]"
            fields(edge, {"source", "target", "label", "dashed", "route", "sourcePort", "targetPort"},
                   {"source", "target"}, loc)
            for end in ("source", "target"):
                require(type(edge[end]) is str and edge[end] in ids, f"{loc}.{end}: unknown node endpoint")
            pair = (edge["source"], edge["target"])
            require(pair[0] != pair[1], f"{loc}: self edges are unsupported; use a separate cache node")
            require(pair not in links, f"{loc}: duplicate directed edge {pair}")
            links.add(pair)
            short_text(edge.get("label", ""), 18, f"{loc}.label", empty=True)
            require(type(edge.get("dashed", False)) is bool, f"{loc}.dashed: expected a boolean")
            require(edge.get("route", "auto") in ("auto", "direct", "above", "below", "left", "right"),
                    f"{loc}.route: expected auto, direct, above, below, left, or right")
            for port in ("sourcePort", "targetPort"):
                require(type(edge.get(port, "east")) is str and edge.get(port, "east") in PORTS,
                        f"{loc}.{port}: expected north, south, east, or west")
    require(total <= 40, "diagram: use at most 40 nodes across all panels")


def position(node):
    return node["column"] * DX, -node["row"] * DY


def port_point(node, port):
    x, y = position(node)
    w, h = (.46, .46) if node["kind"] == "operator" else (WIDTH / 2, HEIGHT / 2)
    return {"north": (x, y + h + .05), "south": (x, y - h - .05),
            "east": (x + w + .05, y), "west": (x - w - .05, y)}[port]


def intersects(a, b, node, padding=.12):
    """Slab intersection with a padded node rectangle."""
    x, y = position(node)
    low, high = 0., 1.
    w, h = (.46, .46) if node["kind"] == "operator" else (WIDTH / 2, HEIGHT / 2)
    for start, finish, center, half in zip(a, b, (x, y), (w + padding, h + padding)):
        delta = finish - start
        if abs(delta) < 1e-10:
            if abs(start - center) > half:
                return False
        else:
            ends = sorted(((center - half - start) / delta, (center + half - start) / delta))
            low, high = max(low, ends[0]), min(high, ends[1])
            if low > high:
                return False
    return True


def panel_geometry(panel):
    nodes = {node["id"]: node for node in panel["nodes"]}
    xy = [position(n) for n in nodes.values()]
    xmin, xmax = min(p[0] for p in xy) - WIDTH / 2, max(p[0] for p in xy) + WIDTH / 2
    ymin, ymax = min(p[1] for p in xy) - HEIGHT / 2, max(p[1] for p in xy) + HEIGHT / 2
    paths, lanes = [], dict.fromkeys(("above", "below", "left", "right"), 0)
    outer_ports = {"above": "north", "below": "south", "left": "west", "right": "east"}
    reserved = {(edge[end], outer_ports[edge["route"]]) for edge in panel["edges"]
                if edge.get("route") in outer_ports for end in ("source", "target")}
    for edge in panel["edges"]:
        source, target = nodes[edge["source"]], nodes[edge["target"]]
        sx, sy = position(source)
        tx, ty = position(target)
        across = ("east", "west") if tx > sx else ("west", "east")
        down = ("north", "south") if ty > sy else ("south", "north")
        default = down if abs(ty - sy) > abs(tx - sx) else across
        if sx != tx and sy != ty and edge.get("route", "auto") == "auto":
            # Never borrow the first part of a dashed residual for a solid branch.
            if (source["id"], default[0]) in reserved or (target["id"], default[1]) in reserved:
                default = across if default == down else down
        a, b = port_point(source, edge.get("sourcePort", default[0])), port_point(target, edge.get("targetPort", default[1]))
        others = [n for n in nodes.values() if n["id"] not in (edge["source"], edge["target"])]
        blocked = any(intersects(a, b, n) for n in others)
        route = edge.get("route", "auto")
        require(not (blocked and route == "direct"),
                f"edge {edge['source']} → {edge['target']}: direct path crosses a node; use an outer route")
        points = [a, b]
        if route == "auto":
            # Prefer an orthogonal branch. Leave its source and approach its target
            # through the selected faces, even when two nodes are on different rows.
            if a[0] != b[0] and a[1] != b[1] and not (edge.get("sourcePort") or edge.get("targetPort")):
                axis = 0 if default[0] in ("east", "west") else 1
                mid = (a[axis] + b[axis]) / 2
                elbows = [(mid, a[1]), (mid, b[1])] if axis == 0 else [(a[0], mid), (b[0], mid)]
                candidate = [a, *elbows, b]
                if not any(intersects(p, q, n) for p, q in zip(candidate, candidate[1:]) for n in others) and (
                        (a[axis] < b[axis]) == (default[0] in ("east", "north"))):
                    points, blocked = candidate, False
            route = ("right" if sx == tx else "above") if blocked else "direct"
        if route == "direct":
            require(not any(intersects(p, q, n, padding=0) for p, q in zip(points, points[1:]) for n in (source, target)),
                    f"edge {edge['source']} → {edge['target']}: ports direct the edge through its endpoint; choose facing ports")
        if route != "direct":
            port = outer_ports[route]
            require(edge.get("sourcePort", port) == port and edge.get("targetPort", port) == port,
                    f"edge {edge['source']} → {edge['target']}: {route} route requires {port} ports")
            a, b = port_point(source, port), port_point(target, port)
            require((a[0] != b[0]) if route in ("above", "below") else (a[1] != b[1]),
                    f"edge {edge['source']} → {edge['target']}: {route} route overlaps itself; choose a perpendicular outer route")
            offset = .6 + .32 * lanes[route]
            lanes[route] += 1
            outer = {"above": ymax + offset, "below": ymin - offset,
                     "left": xmin - offset, "right": xmax + offset}[route]
            points = ([a, (a[0], outer), (b[0], outer), b] if route in ("above", "below")
                      else [a, (outer, a[1]), (outer, b[1]), b])
            require(not any(intersects(p, q, n) for p, q in zip(points, points[1:]) for n in others),
                    f"edge {edge['source']} → {edge['target']}: {route} route is blocked; choose another route or grid position")
        paths.append((edge, points))
    all_points = xy + [point for _, points in paths for point in points]
    bounds = (min(xmin, min(p[0] for p in all_points)) - .45,
              max(xmax, max(p[0] for p in all_points)) + .45,
              min(ymin, min(p[1] for p in all_points)) - .45,
              max(ymax, max(p[1] for p in all_points)) + (.95 if panel.get("title") else .45))
    return paths, bounds


def transpose(panel):
    """Turn the grid, including any named ports, without turning the text or changing the source."""
    flip = {"east": "south", "west": "north", "north": "west", "south": "east",
            "above": "left", "below": "right", "right": "below", "left": "above"}
    nodes = [dict(n, row=n["column"], column=n["row"]) for n in panel["nodes"]]
    edges = [{k: flip.get(v, v) if k in ("route", "sourcePort", "targetPort") else v
              for k, v in edge.items()} for edge in panel["edges"]]
    return dict(panel, nodes=nodes, edges=edges)


def plan(spec, width_mm=None, profile="paper"):
    paper = profile == "paper"
    require(width_mm is None or (paper and 60 <= width_mm <= 210),
            "--width-mm must be between 60 and 210 and requires the paper profile")
    arranged = list(spec["panels"])
    panels = [panel_geometry(p) for p in arranged]
    sizes = [(b[1] - b[0], b[3] - b[2]) for _, b in panels]
    horizontal = spec.get("layout", "horizontal") == "horizontal"
    width = sum(w for w, _ in sizes) if horizontal else max(w for w, _ in sizes)
    natural = max(4., width * .55)
    target = (width_mm / 25.4 if width_mm else min(natural, 178 / 25.4)) if paper else natural
    # Preserve the authored panel order. First stack the panels, then turn only
    # grids too wide for 6 pt edge labels. Never shrink type past that limit.
    limit = target / (.55 * 6 / 7.5)
    if width > limit:
        horizontal = False
        for i, (w, h) in enumerate(sizes):
            if w > limit and w > h:
                arranged[i] = transpose(arranged[i])
                panels[i] = panel_geometry(arranged[i])
                bounds = panels[i][1]
                sizes[i] = (bounds[1] - bounds[0], bounds[3] - bounds[2])
        width = max(w for w, _ in sizes)
    height = max(h for _, h in sizes) if horizontal else sum(h for _, h in sizes)
    height += .8 if spec.get("title") else 0
    inches = (target, max(2., height * (target / width if paper else .55)))
    if paper:
        require(width <= limit and inches[1] * 25.4 <= 235,
                "Cannot fit at 6 pt within 235 mm height; increase --width-mm or split the figure")
    dpi = 300 if paper else 200
    require(inches[0] <= 20 and inches[1] <= 12 and inches[0] * inches[1] * dpi ** 2 <= MAX_PIXELS,
            "diagram exceeds 20 × 12 inches or 8 megapixels; split it into smaller figures")
    return panels, sizes, width, height, inches, arranged, horizontal, dpi


def select_font(spec, requested, font_manager, ft2font):
    labels = [spec.get("title", "")]
    for panel in spec["panels"]:
        labels += [panel.get("title", "")] + [n["label"] for n in panel["nodes"]]
        labels += [e.get("label", "") for e in panel["edges"]]
    needed = {ord(c) for c in "".join(labels) if not c.isspace()}
    candidates = [requested] if requested else ["KoddiUD OnGothic", "Pretendard", "Atkinson Hyperlegible Next", "DejaVu Sans", "Noto Sans CJK KR", "Noto Sans CJK SC",
                  "Noto Sans CJK JP", "Apple SD Gothic Neo", "PingFang SC", "Malgun Gothic", "Arial Unicode MS"]
    for name in candidates:
        try:
            path = font_manager.findfont(font_manager.FontProperties(family=[name]), fallback_to_default=False)
        except ValueError:
            continue
        if needed <= set(ft2font.FT2Font(path).get_charmap()):
            return name
    raise DiagramError("No installed font covers all labels (including CJK/symbols). "
                       "Install a suitable font yourself or use --font with an installed font name.")


def fit_node_text(ax, artist, width, height, lines=2):
    """Wrap against real font metrics; reject text that cannot fit readably."""
    renderer = ax.figure.canvas.get_renderer()
    ax.apply_aspect()
    origin, extent = ax.transData.transform((0, 0)), ax.transData.transform((width, height))
    max_width, max_height = extent - origin
    def measure(value):
        return renderer.get_text_width_height_descent(value, artist.get_fontproperties(), ismath=False)[0]
    remaining, wrapped = artist.get_text().strip(), []
    while remaining:
        end = len(remaining)
        while end and measure(remaining[:end]) > max_width:
            end -= 1
        require(end > 0, "Node label cannot fit the selected font; shorten it or choose another font")
        if end < len(remaining):
            boundary = remaining.rfind(" ", 0, end + 1)
            if boundary > 0:
                end = boundary
        require(end == len(remaining) or not (remaining[end-1].isascii() and remaining[end-1].isalnum() and
                remaining[end].isascii() and remaining[end].isalnum()),
                f"Node label {artist.get_text()!r} is too wide; shorten it")
        wrapped.append(remaining[:end].rstrip())
        remaining = remaining[end:].lstrip()
    require(len(wrapped) <= lines, f"Node label {artist.get_text()!r} is too wide; shorten it")
    artist.set_text("\n".join(wrapped))
    require(artist.get_window_extent(renderer).height <= max_height,
            f"Node label {artist.get_text()!r} is too tall; shorten it")


def draw_node(ax, node, patches, font_scale=1):
    x, y = position(node)
    color = COLORS[node.get("accent", "ink")]
    kind = node["kind"]
    if kind == "operator":
        ax.add_patch(patches.Circle((x, y), .46, fc="white", ec=color, lw=1.15, zorder=3))
        artist = ax.text(x, y, node["label"], ha="center", va="center", fontsize=10 * font_scale, weight="bold", color="#222222", zorder=4)
        fit_node_text(ax, artist, .70, .70, lines=1)
        return
    if kind == "vector":
        # Keep the label symbolic. An arbitrary number of tiles would imply a dimension.
        for side in (-1, 1):
            edge = x + side * WIDTH / 2
            inset = edge - side * .11
            half = HEIGHT / 2
            ax.plot([inset, edge, edge, inset], [y - half, y - half, y + half, y + half],
                    color=color, lw=1.1, solid_capstyle="butt", zorder=3)
        artist = ax.text(x, y, node["label"], ha="center", va="center", fontsize=10 * font_scale, color="#222222", zorder=4)
        fit_node_text(ax, artist, WIDTH - .36, .95)
        return
    rounding = .16 if kind in ("input", "output") else .06
    ax.add_patch(patches.FancyBboxPatch((x - WIDTH / 2, y - HEIGHT / 2), WIDTH, HEIGHT,
                 boxstyle=f"round,pad=0,rounding_size={rounding}",
                 fc=color + "12" if kind == "module" else "white", ec=color, lw=1, zorder=3))
    label_y = y
    if kind in ("tensor", "tokens", "cache"):
        label_y = y - .30
        if kind in ("tensor", "tokens"):
            # One array with internal rules. Tint is constant because the input has no cell values.
            rows = 3 if kind == "tensor" else 1
            ax.add_patch(patches.Rectangle((x - .66, y + .04), 1.32, .39, fc=color + "24", ec=color, lw=.65, zorder=4))
            for col in range(1, 6):
                ax.plot([x - .66 + col * .22] * 2, [y + .04, y + .43], color=color, lw=.5, zorder=4)
            for row in range(1, rows):
                ax.plot([x - .66, x + .66], [y + .04 + row * .13] * 2, color=color, lw=.5, zorder=4)
        else:
            for layer in range(3):
                ax.add_patch(patches.FancyBboxPatch((x - .59 + layer * .06, y + .01 + layer * .12), 1.06, .20,
                             boxstyle="round,pad=0,rounding_size=.045", fc="white", ec=color, lw=.9, zorder=4 + layer))
    artist = ax.text(x, label_y, node["label"], ha="center", va="center", fontsize=9 * font_scale, color="#222222", linespacing=1.08, zorder=8)
    fit_node_text(ax, artist, WIDTH - .18, .50 if kind in ("tensor", "tokens", "cache") else .95)


def is_branch(start, elbow, paths):
    """A dot joins a turn to a straight run from the same source, never to a crossing."""
    axis = 1 if start[0] == elbow[0] else 0
    for _, run in paths:
        a, b = run[:2]
        if a == start and a[1 - axis] == b[1 - axis] and min(a[axis], b[axis]) < elbow[axis] < max(a[axis], b[axis]):
            return True
    return False


def edge_label(ax, edge, points, panel, paths, font_scale):
    """Try both sides of each segment against the actual printed bounds."""
    from matplotlib.transforms import Bbox
    text = edge["label"]
    artist = ax.text(0, 0, text, fontsize=7.5 * font_scale, color="#444444",
                     ha="center", va="center", linespacing=1.08, zorder=9)
    segments = [(a, b) for _, run in paths for a, b in zip(run, run[1:])]
    def length(pair):
        a, b = pair
        return max(abs(a[0] - b[0]), abs(a[1] - b[1]))
    spans = sorted(zip(points, points[1:]), key=length, reverse=True)
    renderer = ax.figure.canvas.get_renderer()
    ax.apply_aspect()
    inverse = ax.transData.inverted()
    avoid = [other.get_window_extent(renderer).transformed(inverse) for other in ax.texts if other is not artist]
    for node in panel["nodes"]:
        x, y = position(node)
        w, h = (.46, .46) if node["kind"] == "operator" else (WIDTH / 2, HEIGHT / 2)
        avoid.append(Bbox.from_extents(x - w, y - h, x + w, y + h))
    wrapped = textwrap.fill(text, max(6, len(text) // 2), break_long_words=False, break_on_hyphens=False)
    for words in dict.fromkeys([text, wrapped]):
        if words.count("\n") > 1:
            continue
        artist.set_text(words)
        size = artist.get_window_extent(renderer).transformed(inverse)
        w, h = size.width / 2, size.height / 2
        for a, b in spans:
            vertical = abs(a[0] - b[0]) < .1
            dx, dy = (w + .13, 0) if vertical else (0, h + .11)
            for side in (1, -1):
                x, y = (a[0] + b[0]) / 2 + side * dx, (a[1] + b[1]) / 2 + side * dy
                box = Bbox.from_extents(x - w, y - h, x + w, y + h).padded(.07)
                if not all(ax.viewLim.contains(*pt) for pt in box.get_points()):
                    continue
                if any(box.overlaps(ob) for ob in avoid):
                    continue
                if any(box.overlaps(Bbox([p, q])) for p, q in segments):
                    continue
                artist.set_position((x, y))
                return
    raise DiagramError(f"Edge label {text!r} cannot fit clear of nodes and wires; shorten it or spread the grid")


def render(spec, geometry, font, staging, formats=("png",), profile="paper"):
    import matplotlib
    matplotlib.use("Agg")
    from matplotlib import pyplot as plt, patches
    from matplotlib.path import Path as MplPath
    panels, sizes, width, height, inches, arranged, horizontal, dpi = geometry
    font_scale = 1.5 if profile == "presentation" else min(1, inches[0] / (width * .55))
    settings = {"font.family": font, "svg.fonttype": "none", "pdf.fonttype": 42,
                "text.usetex": False, "text.parse_math": False, "figure.dpi": 160,
                "savefig.dpi": dpi, "axes.unicode_minus": False}
    with matplotlib.rc_context(settings), warnings.catch_warnings():
        warnings.simplefilter("error", UserWarning)
        warnings.simplefilter("error", RuntimeWarning)
        fig = plt.figure(figsize=inches, facecolor="white")
        try:
            if spec.get("title"):
                fig.text(.025, 1 - .20 / height, spec["title"], va="top", fontsize=12 * font_scale, weight="bold", color="#222222")
            xoffset, yoffset = 0., height - (.8 if spec.get("title") else 0)
            for panel, (paths, bounds), (pw, ph) in zip(arranged, panels, sizes):
                if not horizontal:
                    yoffset -= ph
                    xoffset = (width - pw) / 2
                ax = fig.add_axes([xoffset / width, (yoffset - ph if horizontal else yoffset) / height,
                                   pw / width, ph / height])
                ax.set(xlim=bounds[:2], ylim=bounds[2:])
                ax.set_aspect("equal")
                ax.axis("off")
                if panel.get("title"):
                    if horizontal:
                        ax.text(bounds[0] + .4, bounds[3] - .20, panel["title"], va="top", fontsize=10 * font_scale, weight="bold", color="#222222")
                    else:
                        fig.text(.4 / width, (yoffset + ph - .20) / height, panel["title"], va="top",
                                 fontsize=10 * font_scale, weight="bold", color="#222222")
                for edge, points in paths:
                    path = MplPath(points, [MplPath.MOVETO] + [MplPath.LINETO] * (len(points) - 1))
                    ax.add_patch(patches.FancyArrowPatch(path=path, arrowstyle="-|>", mutation_scale=11 * font_scale,
                                 lw=1.1 * font_scale, linestyle="--" if edge.get("dashed") else "-", color="#666666", zorder=2))
                    if edge.get("label"):
                        edge_label(ax, edge, points, panel, paths, font_scale)
                for _, points in paths:
                    if len(points) >= 3 and is_branch(points[0], points[1], paths):
                        ax.plot(*points[1], "o", ms=2.7 * font_scale, color="#666666", zorder=3)
                for node in panel["nodes"]:
                    draw_node(ax, node, patches, font_scale)
                if horizontal:
                    xoffset += pw
            fig.canvas.draw()
            for ax in fig.axes:
                for artist in ax.texts:
                    box = artist.get_window_extent(fig.canvas.get_renderer())
                    require(ax.bbox.x0 <= box.x0 and box.x1 <= ax.bbox.x1 and ax.bbox.y0 <= box.y0 and box.y1 <= ax.bbox.y1,
                            f"Label {artist.get_text()!r} exceeds panel bounds; shorten it or adjust the grid")
            for artist in fig.texts:
                require(fig.bbox.contains(*artist.get_window_extent().get_points()[1]),
                        "Diagram title exceeds figure bounds; shorten it")
            for ext in formats:
                fig.savefig(staging / OUTPUT_NAMES[ext], format=ext, dpi=dpi, facecolor="white")
            return [int(inches[0] * dpi), int(inches[1] * dpi)]
        finally:
            plt.close(fig)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("--output-dir", type=Path, required=True)
    parser.add_argument("--overwrite", action="store_true", help="explicitly replace the selected renderer outputs")
    parser.add_argument("--font", help="installed font family covering every label")
    parser.add_argument("--width-mm", type=float, help="printed width, 60–210 mm; paper only, default at most 178 mm")
    parser.add_argument("--profile", choices=("paper", "presentation"), default="paper",
                        help="presentation enlarges labels and arrows; crowded labels fail instead of shrinking")
    parser.add_argument("--formats", nargs="+", choices=("png", "pdf", "svg"), default=["png"],
                        help="PNG by default; request png pdf svg for publication exports")
    parser.add_argument("--timeout", type=float, default=DEFAULT_TIMEOUT, help="wall time in seconds, at most 120")
    parser.add_argument("--_worker-dir", type=Path, help=argparse.SUPPRESS)
    args = parser.parse_args(argv)
    try:
        spec, raw = load_spec(args.input)
        geometry = plan(spec, args.width_mm, args.profile)
        require(len(set(args.formats)) == len(args.formats) and "png" in args.formats,
                "formats must be unique and include png")
        formats = tuple(args.formats)
        if args._worker_dir is not None:
            import matplotlib.font_manager as font_manager
            import matplotlib.ft2font as ft2font
            font = select_font(spec, args.font, font_manager, ft2font)
            dimensions = render(spec, geometry, font, args._worker_dir, formats, args.profile)
            (args._worker_dir / OUTPUT_NAMES["sourceJson"]).write_bytes(raw)
            (args._worker_dir / "render-result.json").write_text(json.dumps({"font": font, "dimensions": dimensions}))
            return 0
        output = args.output_dir.resolve()
        targets = {key: output / OUTPUT_NAMES[key] for key in ("sourceJson", *formats)}
        require(args.overwrite or not any(p.exists() or p.is_symlink() for p in targets.values()),
                "Output already exists; choose a new directory or explicitly pass --overwrite")
        output.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(prefix=".method-render-", dir=output.parent) as temporary:
            staging = Path(temporary)
            # The parent owns staging, so a timed-out worker cannot leave large temporary files.
            source = staging / "input.json"
            source.write_bytes(raw)
            command = [str(source), "--output-dir", str(output), "--_worker-dir", str(staging),
                       "--profile", args.profile, "--formats", *formats]
            if args.width_mm is not None:
                command += ["--width-mm", str(args.width_mm)]
            if args.font:
                command += ["--font", args.font]
            result = run_python(Path(__file__).resolve(), command, timeout=args.timeout)
            if result:
                return result
            details = json.loads((staging / "render-result.json").read_text())
            outputs = {key: {"path": str(path), **file_metadata(staging / OUTPUT_NAMES[key])}
                       for key, path in targets.items()}
            outputs["png"].update(width=details["dimensions"][0], height=details["dimensions"][1])
            output.mkdir(parents=True, exist_ok=True)
            published = []
            try:
                for key, target in targets.items():
                    if args.overwrite:
                        os.replace(staging / OUTPUT_NAMES[key], target)
                    else:
                        os.link(staging / OUTPUT_NAMES[key], target)
                        published.append(target)
            except OSError:
                for target in published:
                    target.unlink()
                raise
        print(json.dumps({"schemaVersion": 1, "font": details["font"], "profile": args.profile, "outputs": outputs}, ensure_ascii=False))
        return 0
    except (DiagramError, RenderLimitError, OSError, ImportError, Warning) as error:
        print(f"method-figure: {error}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main())
