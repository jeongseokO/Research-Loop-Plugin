# Shared Matplotlib style

Use Python with Matplotlib in an existing environment. The helper has no network, research-data access or upload side effects. Resolve the skill directory from this reference's location, not a machine-specific path. Write data/scripts/exports in the user's working directory, never in the installed plugin.

## Import and export

For this **synthetic example only**, save the code as a local script and pass the absolute skill directory and output directory as its two arguments. Replace the inputs with verified data for research. If sharing the unchanged example, identify it as synthetic in the external caption.

```python
import json
import sys
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

sys.path.insert(0, str(Path(sys.argv[1]).resolve() / "scripts"))
from research_plot import style_context, draw_delta_panel, save_figure  # slide figures: slide_context, figure_record

with style_context():
    fig, ax = plt.subplots(figsize=(7, 4), layout="constrained")
    draw_delta_panel(ax, ["Condition A", "Condition B", "Condition C"], [1.2, -0.8, 0])
    ax.set(xlabel="Δ score (points)")
    manifest = save_figure(fig, Path(sys.argv[2]) / "comparison")
print(json.dumps(manifest))
```

Run the local script through `<plugin-root>/scripts/render_guard.py` using the
same Python environment: `python <plugin-root>/scripts/render_guard.py plot.py
<skill-directory> <output-directory>`. Resolve the actual paths from this
installed skill. The guard starts a single process, forces common numerical
library thread settings to one, and stops the job after 60 seconds. `--timeout`
before the script may choose a smaller limit or at most 120 seconds. A same-user
lock rejects overlapping guarded jobs instead of queuing them. On POSIX a timeout
kills the process group; on Windows it kills the Python worker. Do not spawn child
jobs from the plotting script. Use your server's scheduler/cgroup/container for
hard CPU and memory quotas; this launcher is not a sandbox.

The guard controls the whole script only when you launch through it. Importing
the helper directly does not add a timeout or prevent concurrent callers. A
stopped custom script may leave its own files: write exports into a dedicated
working directory and inspect failed output before reusing it. Do not wrap the
method-figure command in this guard; that command already starts a guarded worker.

For ordinary and grouped bars, label the measured centre at each bar end. Choose the displayed precision from the data. Use `None` for `decimals` to keep the numeric representation when no common precision applies. The helper skips missing (NaN) values and leaves explicit limits alone. At export it checks the labels together, rotates crowded vertical labels and asks for more room if they still do not fit. For stacks label the segments separately. Check the exported vector at its intended column width.

```python
# Synthetic illustration at 85 mm. Place inside the style context above.
from research_plot import label_bars, style_axes
fig, ax = plt.subplots(figsize=(85/25.4, 2.45), layout="constrained")
style_axes(ax)
bars = ax.bar(["A", "B", "C"], [6.4, 7.2, 8.1], width=.56, yerr=[.3, .2, .5],
              color=["#96a8b6", "#96a8b6", "#26456a"], capsize=2)
label_bars(ax, bars, decimals=1)
ax.set(ylabel="Throughput (examples/s)")
save_figure(fig, "throughput", formats=("png", "pdf", "svg"))
```

The style applies to ordinary Matplotlib plots too: call `style_axes(ax, grid="y")` for curves or distributions, `grid="x"` for horizontal comparisons, or `grid=None` for a heatmap. The asset [research-loop.mplstyle](../assets/research-loop.mplstyle) is reusable without the helper, but font discovery, export handling and annotations then remain the caller's responsibility.

## A figure for a Research Loop slide

Draw a deck's figure inside `slide_context` with the deck's template (its `preset`: `ledger` when none was named, `proof` for a paper talk), the layout slot it goes in and the deck's purpose. A deck without a template names a look and an accent instead. The canvas is that slot's picture box at 96 px an inch, so the type in the figure is the type on the slide; do not change the figure size. Plot the series the slide's claim is about first: it takes `style.focus` (the accent), and each other series a hue of its own from `style.series`, none close to the accent. Never draw several series in shades of grey or of one colour: a legend and a print cannot tell them apart. Then record how it was made.

```python
with slide_context("ledger", slot="claim-figure", purpose="talk") as style:
    fig, ax = plt.subplots(layout="constrained")
    ax.plot(layers, per_layer, label="Per-layer budget")    # the claim's series: style.focus
    ax.plot(layers, uniform, label="Uniform budget")        # the next hue of style.series, not grey
    ax.set(xlabel="Layer", ylabel="Loss")
    ax.grid(axis="y")                                       # in the template's rule colour
    ax.legend(loc="upper left")
    manifest = save_figure(fig, Path(sys.argv[2]) / "kv-loss", background=style.background)
commit = subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()
made = figure_record(["results/kv.csv"], "figures/kv_loss.py", look="ledger", slot="claim-figure", commit=commit)
```

Upload the PNG, then save it as a `plot` block with `made` (and a caption and alt text). If the deck moves to another template, draw the figure again rather than restyling the image; the app says so when the look under it changed.

## Helper API

- `slide_context(look, slot="claim-figure", purpose="talk", accent=None, font_paths=(), portable=True)`: a deck's style for one slide figure; yields a `SlideStyle`. `look` is the deck's template (folio, signal, margin, phase, ledger, field, vector, proof, atlas or focus) or, without one, its look (notebook, lab, vivid, paper, stage or report); `slot` claim-figure, points-figure, figure, comparison or big-number; `purpose` talk, progress, memo or journal; `accent` one of the look's four (its first when omitted). Unknown names raise `ValueError` listing the possible ones. Axis names take the purpose's caption size and ticks and legends 2 pt less (never under 12). Faces are the plugin's Research Loop Sans or Serif (Latin) with an installed Korean face for Hangul; a warning says when none is installed. Settings and font registrations are restored on exit.
- `SlideStyle`: `background`, `strong`, `body`, `muted`, `axis`, `rule`, `focus` and `ramp` (colours as `#RRGGBB`; `ramp` only for ordered levels such as budgets), `series` (the colour cycle: the accent, then distinct hues), `categories` (the look's four accents, the chosen first: only for categories that are each worth stressing), `sequential` (a colour map from the ground to the accent, for heatmaps), `family`, `label_size`, `tick_size`, `figsize`.
- `figure_record(data, code=None, *, look, slot, commit=None, tool=None, root=None)`: the plot block's `made`: 1–8 data files and the code, named relative to the repository (`root`, the working directory by default), each with its SHA-256; the commit (7–40 hex digits), the tool (this Matplotlib by default), look, slot and today's date. For a template the record names the look it is built on. Absolute paths and paths that leave the repository raise `ValueError`; a missing file raises `FileNotFoundError`.

- `style_context(font_paths=(), portable=True, profile="paper")`: temporary plotting defaults; yields the selected font family. `presentation` uses a 10.5 × 5.6 inch default canvas, 18 pt labels, 16 pt ticks/legends and stronger lines/markers. `paper` preserves existing defaults. Both restore settings on exit and keep the same data, axis and export limits. Prefer NanumSquare, otherwise an installed fallback. Optional local font paths are explicit inputs; no font download. Inspect Korean/math glyphs even if a fallback was selected. Custom font files should be trusted local assets.
- `style_axes(ax, grid="y")`: quiet grid and axes, without altering values or scale limits. `grid` accepts `"x"`, `"y"`, or `None`.
- `series_style(i)`: series `i` (0-7) as `{"color", "marker", "linestyle"}` from `SERIES`, `MARKERS`, `LINESTYLES`; for bars use only its colour. A ninth series raises `ValueError`: fold into "Other" or panels.
- `delta_limits(values)`: data-derived symmetric limits for deltas. For comparable panels, pass the combined values once and reuse the limits. Never reuse the illustrative `[-7, 7]` range blindly.
- `draw_delta_panel(ax, labels, values, title=None, limits=None)`: signed horizontal bars and endpoint values, preserving input order. Zero is neutral. Returns Matplotlib bars. Explicit limits must include zero and all values; labels move inward when those limits leave little room. A title, if used, is a short panel identifier, not an explanation. This helper does not compute averages, rank models, calculate uncertainty or know whether higher is better.
- `save_figure(fig, output_stem, dpi=300, portable=True, overwrite=False, formats=("png",), close=True, background=None)`: PNG and a small manifest containing actual byte sizes and streamed SHA-256. The figure is saved on white unless `background` names its ground; a slide figure passes `style.background`. Use `formats=("png", "pdf", "svg")` only when publication formats are needed. Existing exports are preserved unless you explicitly choose `overwrite=True`. The figure closes on success or failure; use `close=False` only when the caller will close it in `finally`. Portable SVG uses glyph paths; `portable=False` keeps editable text where matching fonts exist. It does not upload or save research pages.

Bounds are checked before export: DPI 240–600, at most 16 × 12 inches and 12
megapixels (including the interactive canvas), 4 axes, 2,000 artists, 100,000
combined path/data points, and 2,000,000 image array values. Delta panels accept
at most 100 values and 200 characters per label/title. Iterable inputs stop at
their limit instead of consuming unbounded generators. Font paths are limited
to eight. Export keeps the fixed canvas; use constrained layout or explicit
margins rather than an unbounded tight bounding box. The limits apply to ordinary
Matplotlib objects and do not undo data/artist allocations already made by your
script or constrain arbitrary custom artist code. Inspect file sizes and load a
bounded subset/aggregate before constructing the plot; never allocate a huge
array and expect export validation to protect that earlier operation.

## Adapt deliberately

Several series take `SERIES`, the default cycle: eight distinct hues in a fixed order (blue, orange, sky blue, gold, magenta, umber, violet, red), none grey, each 3:1 on white and apart for colour-blind readers. For a paper figure give each line `**series_style(i)`, its colour, marker and line style, so it also reads in greyscale print; past eight series fold the rest into "Other" or use panels. Never draw compared series in greys or in shades of one hue; grey is only a single reference (a baseline) beside a stressed series. Keep each entity's colour the same across comparable figures. `BLUE` and `ORANGE` remain the signs of a delta panel; `PURPLE` can mark a declared criterion but is not an automatic best-model rule.

Choose ranges from all relevant observations and available intervals. Absolute bars/areas start at zero; deltas include zero. To show small differences among high scores, use dots, a meaningful line plot or a separate delta panel instead of cropped bars. A tighter point/line range must be plainly labeled, include intervals and padding, and be disclosed in the external caption; retain absolute values and never imply significance from zoom. Comparable panels share scales. Heatmaps use a continuous sequential or zero-centered diverging map. Keep missing observations missing.

Decide what the reader should compare before choosing axes or a legend. Separate higher-is-better and lower-is-better metrics into distinct table groups/panels; do not mix incompatible units. Mark direction (↑/↓) and define deltas, distinguishing percentage points from relative percent. The helper colors signs, not benefits: do not call positive change an improvement without checking the metric. Never negate or complement values merely to harmonize a display. Any favorable counterpart requires a verified definition/denominator, explicit label and reproducible calculation; preserve raw values.

Prefer a few readable direct value labels over dense numbers. Retain the full data in the source/table and show material uncertainty when available. At narrow page widths, split a multi-panel figure rather than shrink its text. Keep prose outside the canvas, including explanations placed in a title or blank margin.

Keep inputs, units, aggregation code and figure source alongside the exports. Open the PNG before attaching; verify saved links with the Research Loop workflow. A valid manifest proves file bytes, not scientific correctness or legibility.
