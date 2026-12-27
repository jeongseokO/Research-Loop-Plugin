# Local method figure renderer

`render-method-figure.py INPUT.json --output-dir DIR [--overwrite] [--font "Installed Font"] [--profile paper|presentation] [--formats png pdf svg] [--timeout 60]`

The default profile is `paper`. `presentation` enlarges labels and arrows by 1.5 while retaining the source, layout, output bounds and clipping checks. It can reject labels that fit the paper profile: shorten labels or split the figure instead of reducing type. Inspect the final slide placement; a preset alone cannot guarantee readability. The manifest records the profile used.

The renderer requires Python 3.9+ and matplotlib. Tested with Python 3.9.13 and
matplotlib 3.9.4. It uses no model API, network fetch, browser, raw SVG input,
HTML input, shell execution, or source-code evaluation. Run it locally; uploading
is a separate existing Research Loop workflow.

The example is a **synthetic demonstration**, not a depiction or measurement of
an actual paper or experiment. It shows token selection and gated fusion solely
to exercise the visual grammar. Do not present it as research evidence.

## JSON grammar

Only these fields are accepted. Unknown fields are rejected.

- Root: `schemaVersion` (integer `1`), `panels`, optional `title` and `layout`.
- `layout`: `horizontal` (default) or `vertical` controls panel arrangement.
- Panel: `nodes`, `edges`, optional short `title`.
- Node: `id`, `label`, `kind`, `row`, `column`, optional `accent`.
- `kind`: `module`, `vector`, `tensor`, `tokens`, `cache`, `operator`, `input`, `output`.
  Use `vector` for a bracketed name and known dimension, e.g. `h (d=512)`. The grid in `tensor` and the strip in `tokens` are schematic. Their cells carry no measurements.
- `row` and `column`: integers 0–4. Rows increase downward; columns rightward.
- `accent` defaults to `ink` for the focal operation. Use `gray` for reference. Use `teal`, `blue`, `orange` or `purple` when an existing legend or the reader specifies it.
- Edge: `source`, `target`, optional `label`, `dashed`, `route`, `sourcePort`,
  `targetPort`.
- `route`: `auto` (default), `direct`, `above`, `below`, `left`, `right`.
- Ports: `north`, `south`, `east`, `west`.
- `dashed`: a JSON boolean.

Node IDs begin with an ASCII letter and contain up to 40 letters, digits,
underscores, or hyphens. IDs are local to each panel. Root titles allow 64
characters, panel titles 48, node labels 28 (operators 8), and edge labels 18.
All labels are literal text; `$` does not enable math, and XML metacharacters
remain text. Line breaks, controls, and hidden formatting are rejected. Node
labels wrap to at most two lines using actual font metrics. Oversized labels
fail with an explanation instead of overflowing; operator labels should be
short symbols such as `+` or `×`.

These are size limits, not permission to put explanation in a short label.
Titles identify panels; labels identify components, operations or quantities.
No interpretive sentences, conclusions or captions belong in any JSON text
field. Write them in the external page caption instead. The renderer checks
length and layout, not meaning: inspect the rendered image before attaching it.

Limits: 128 KB UTF-8 JSON; 1–4 panels; 1–20 nodes and at most 32 edges per panel;
at most 40 total nodes; exported page at most 20 × 12 inches and 8 megapixels.
The command starts one guarded worker, with 60 seconds wall time by default
(a positive `--timeout` no greater than 120 seconds) and common numerical-library
thread settings forced to one. A same-user lock rejects overlapping guarded jobs.
On POSIX a timeout kills the process group; on Windows it kills the renderer
worker. This renderer does not start additional workers. Parent-owned temporary
output is cleaned even when the worker times out. This is not an OS CPU/RAM quota;
use a server scheduler/cgroup/container for hard shared-resource isolation.
The grammar does
not accept explicit canvas or object sizes. NaN, Infinity, duplicate JSON keys,
duplicate node IDs or grid cells, unknown endpoints, duplicate directed edges,
and self edges are rejected.

## Layout and edges

Grid spacing is automatic. Modules use rounded boxes; tensors use cell grids;
tokens use token tiles; caches use stacked layers; operators use circles.
Use these only when they match the actual subject, not as a universal layout.
Keep the main flow left-to-right or bottom-to-top (rows increase downward, so
bottom-to-top edges run from larger to smaller row indices). Distinct edge styles
must have explicit meanings; check branch/merge junctions in the rendered image.
These glyphs are symbolic: tile counts do not encode actual token counts or
tensor dimensions. Add concise quantities such as N or k when relevant.

Automatic edges prefer facing ports and right angles. If another node blocks
the path, the renderer tries a lane above the panel or to its right for a
vertical skip. Explicit `direct` routes must be clear. Give residuals their own
outer routes. Above and below use north and south ports respectively on both
ends. Left and right use west and east ports.
Explicit incompatible ports, routes through other nodes, or routes that retrace
themselves are rejected. Reposition the nodes or choose another route when this
occurs. General edge crossings are not prohibited; use sparse layouts and
inspect the figure when several flows meet.

The renderer measures label bounds in the selected font. It tries both
sides of each segment to keep edge labels off the wires, nodes and other
labels. Shorten the label or increase the grid spacing if neither side fits. It does not infer scientific
meaning or correct an incorrect mechanism. Review node types, arrows, retained
versus discarded data, and residual direction against the source method.

## Paper size

Set `--width-mm` to the actual column width (60–210 mm). For example, run
`python3 scripts/render-method-figure.py examples/token-selection.json --output-dir proof --width-mm 85 --formats png svg pdf`.
Without a width, paper output stays at its natural size up to 178 mm. To
preserve at least 6 pt text, the renderer can stack panels in source order
and transpose a wide grid. Ports and outer routes turn with the grid. Inspect
the branch points again. Split a figure if it would exceed 235 mm in height
or require smaller labels. These are internal layout limits. Check the
venue's actual specification and verify the PDF at its final placed size.
Omit `--width-mm` for `--profile presentation`.

## Files and manifest

Two files are written by the bare CLI: `method-source.json` and `method-overview.png`.
For research figures, pass `--formats png pdf svg` to retain editable SVG/vector PDF
alongside PNG and source as the standard deliverable. Formats are rendered
sequentially. The source JSON is preserved
byte-for-byte. SVG keeps selectable text (`svg.fonttype=none`); PDF embeds
TrueType fonts (`pdf.fonttype=42`). PNG uses 300 dpi for paper and 200 dpi
for presentations. The vector outputs retain shapes and text for editing. SVG portability
still depends on a viewer having the selected font installed.

Successful stdout is a single JSON object with `schemaVersion`, `font`, and
`outputs`. Each selected output (`sourceJson`, `png`, and optionally `svg`/`pdf`) contains an
absolute `path`, `byteSize`, and hexadecimal `sha256`. PNG also has integer
`width` and `height`. There is no base64. Use PNG's path/byte count/hash with the
existing signed uploader; this renderer does not upload or publish anything.

Input/schema/route validation happens before importing matplotlib or creating
the output directory. Font and final layout errors publish no output files.
Existing target files are refused unless `--overwrite` is explicit. Files are
rendered in a temporary staging directory before publication. An error prints a
brief explanation to stderr, leaves stdout empty, and exits with status 2.

The default font selection checks actual glyph coverage. It tries DejaVu Sans
and installed CJK families, including Noto Sans CJK, Apple SD Gothic Neo,
PingFang, Malgun Gothic, and Arial Unicode MS. Missing glyph coverage fails
clearly rather than producing replacement boxes. `--font` selects an installed
family; the renderer does not download or install fonts.

## Verification

From the skill directory: `python3 -m unittest discover -s scripts -p '*_test.py' -v`

Tests cover invalid input, route validation, dependency-free validation imports,
output refusal and explicit overwrite, preserved source bytes, PNG dimensions,
manifest hashes, selectable SVG text, XML safety, literal dollar signs, vertical
panels, absent fonts, unsupported CJK glyphs, and clipping failures. Render tests
are explicitly skipped if matplotlib is unavailable; validation tests still run.

## Design for the reading pane

A figure of the app is laid out for the pane and the phone by the app. For a picture of your own, leave the host canvas visible. Use black ink in light mode and white ink in dark mode. Export on white paper. Draw shared parts in `gray` and emphasize the changed operation in `ink`. Name the change, and use a labeled dashed line for an exceptional path. Preserve existing legends. For natural-language labels prefer the reader’s sans face when installed and glyph-complete.

Keep related inputs and outputs on one axis. Connect visible endpoints with short straight strokes. Route a real bypass outside a lane. Leave a clear gap at every label. Avoid a second frame inside a page, shadows, gradients or ornamental icons. On a 340 px split pane a reader must still follow one complete path. When necessary, split the drawing into an overview and a keyed detail with the same names and alignment. Inspect both on light and dark grounds and check the static export separately.
