"""Small Matplotlib helpers; create and export figures inside ``style_context``,
or inside ``slide_context`` for a figure that goes on a Research Loop slide.

Only Matplotlib is required. No backend is selected, fonts are never downloaded,
and importing this module does not change plotting defaults. As with Matplotlib's
own rc_context, the style contexts are intended for sequential use, not threads.
"""

from contextlib import contextmanager
from datetime import date
from functools import lru_cache
import hashlib
from itertools import islice
import json
import math
from pathlib import Path
import re
import tempfile
from typing import NamedTuple
import warnings

import matplotlib as mpl
from cycler import cycler
from matplotlib import font_manager
from matplotlib.colors import Colormap, LinearSegmentedColormap, to_hex
from matplotlib.text import Annotation
from matplotlib.text import Text
from matplotlib.lines import Line2D
from matplotlib.collections import Collection
from matplotlib.image import AxesImage
from matplotlib.patches import Patch
from matplotlib.transforms import nonsingular


BLUE = "#2563B9"
ORANGE = "#C97212"
GRAY = "#B5BFCB"
PURPLE = "#7652AF"
# Several series, each a hue of its own, in this order (the app's series colours, spec §AR): none
# reads as grey, neighbours stay apart under colour-blind simulation, each is 3:1 on white.
SERIES = ("#0961BB", "#D8670E", "#3096B8", "#B18401", "#B53C7F", "#804510", "#653EAE", "#C13C3B")
MARKERS = ("o", "s", "^", "D", "v", "P", "X", "*")
LINESTYLES = ("-", "--", "-.", ":")
INK = "#223047"
TEXT = "#334155"
GRID = "#E7EDF4"
ASSETS = Path(__file__).resolve().parent.parent / "assets"
STYLE_PATH = ASSETS / "research-loop.mplstyle"
# The app's looks, purposes and figure slots, written by the app (npm run build:plot-looks).
SLIDE_LOOKS_PATH = ASSETS / "slide-looks.json"
FONT_DIR = ASSETS / "fonts"
SLIDE_PX_PER_INCH = 96
HANGUL_SANS = ("Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans CJK KR", "Noto Sans KR", "NanumGothic")
HANGUL_SERIF = ("AppleMyungjo", "Noto Serif CJK KR", "Noto Serif KR", "Batang", "NanumMyeongjo")
MAX_POINTS = 100_000
MAX_DELTA_ROWS = 100
MAX_ARTISTS = 2_000
MAX_PIXELS = 12_000_000
MAX_IMAGE_VALUES = 2_000_000
PRESENTATION_STYLE = {
    "figure.figsize": (10.5, 5.6),
    "font.size": 18,
    "axes.labelsize": 18,
    "axes.titlesize": 22,
    "xtick.labelsize": 16,
    "ytick.labelsize": 16,
    "legend.fontsize": 16,
    "lines.linewidth": 2.6,
    "lines.markersize": 7,
}


def _bounded_list(values, limit, name):
    if isinstance(values, (str, bytes)):
        raise ValueError(f"{name} must be a sequence, not text")
    try:
        result = list(islice(iter(values), limit + 1))
    except TypeError as error:
        raise ValueError(f"{name} must be a finite sequence") from error
    if len(result) > limit:
        raise ValueError(f"{name} exceeds the {limit} item limit; split or aggregate the figure")
    return result


def _font_key(name):
    return "".join(character for character in name.casefold() if character.isalnum())


def _select_font(font_paths):
    """Register provided fonts and macOS user NanumSquare files temporarily."""
    manager = font_manager.fontManager
    explicit_families = []
    for filename in _bounded_list(font_paths, 8, "font_paths"):
        path = Path(filename).expanduser()
        try:
            manager.addfont(str(path))
            explicit_families.append(manager.ttflist[-1].name)
        except (OSError, RuntimeError, ValueError) as error:
            warnings.warn(f"Cannot use font {path.name!r}; using installed fonts ({error}).", UserWarning, stacklevel=3)

    user_fonts = Path.home() / "Library" / "Fonts"
    known = {str(Path(entry.fname)) for entry in manager.ttflist}
    if user_fonts.is_dir():
        for path in sorted(islice(user_fonts.iterdir(), 4096)):
            if (_font_key(path.stem).startswith("nanumsquare")
                    and path.suffix.lower() in {".ttf", ".otf", ".ttc"}
                    and str(path) not in known):
                try:
                    manager.addfont(str(path))
                except (OSError, RuntimeError, ValueError):
                    continue

    installed = {entry.name for entry in manager.ttflist if Path(entry.fname).is_file()}
    nanum = sorted((name for name in installed if _font_key(name).startswith("nanumsquare")),
                   key=lambda name: (_font_key(name) != "nanumsquare", len(name), name))
    preferred = nanum + explicit_families + [
        "Noto Sans CJK KR", "Noto Sans KR", "Apple SD Gothic Neo",
        "Malgun Gothic", "NanumGothic", "DejaVu Sans",
    ]
    available = list(dict.fromkeys(name for name in preferred if name in installed))
    if not available:
        raise RuntimeError("No usable plotting font is installed; provide a local font through font_paths.")
    return available


@contextmanager
def style_context(*, font_paths=(), portable=True, profile="paper"):
    """Apply house defaults, yielding the selected family name.

    NanumSquare is preferred when installed. Otherwise an available Korean font,
    then bundled DejaVu Sans, is used. Missing explicit font files warn and fall
    back; fonts lacking a requested glyph retain Matplotlib's glyph warnings.
    Optional ``font_paths`` is an iterable of local font files. Both rcParams and
    temporary font registrations are restored, including when rendering fails.
    ``portable=True`` outlines SVG text and embeds TrueType fonts in PDF.
    ``profile="presentation"`` uses a larger canvas, labels, lines and markers;
    data, axis ranges and export limits stay unchanged. Inspect final placement.
    """
    if profile not in ("paper", "presentation"):
        raise ValueError("profile must be 'paper' or 'presentation'")
    manager = font_manager.fontManager
    original_fonts = list(manager.ttflist)
    original_afm = list(manager.afmlist)
    try:
        families = _select_font(font_paths)
        with mpl.rc_context(fname=str(STYLE_PATH), rc={
            **(PRESENTATION_STYLE if profile == "presentation" else {}),
            "font.family": families,
            "font.sans-serif": families,
            "svg.fonttype": "path" if portable else "none",
        }):
            yield families[0]
    finally:
        manager.ttflist[:] = original_fonts
        manager.afmlist[:] = original_afm
        manager._findfont_cached.cache_clear()


class SlideStyle(NamedTuple):
    """A slide figure's look: its colours as ``#RRGGBB``, its face, sizes and canvas."""
    look: str
    slot: str
    purpose: str
    background: str
    strong: str
    body: str
    muted: str
    axis: str
    rule: str
    focus: str
    ramp: tuple
    series: tuple
    categories: tuple
    sequential: Colormap
    family: str
    label_size: float
    tick_size: float
    figsize: tuple


@lru_cache(maxsize=1)
def _slide_looks():
    return json.loads(SLIDE_LOOKS_PATH.read_text(encoding="utf-8"))


def _one_of(value, options, name):
    if value not in options:
        raise ValueError(f"{name} must be one of {', '.join(options)}; got {value!r}")
    return value


def _slide_fonts(family, font_paths):
    """Register the plugin's face and any given fonts temporarily; return the families to use, in order."""
    manager = font_manager.fontManager
    face = "Research Loop Serif" if family == "serif" else "Research Loop Sans"
    for path in sorted(FONT_DIR.glob(f"research-loop-{family}-*.ttf")):
        try:
            manager.addfont(str(path))
        except (OSError, RuntimeError, ValueError) as error:
            warnings.warn(f"Cannot use the plugin's {path.name}; using installed fonts ({error}).", UserWarning, stacklevel=4)
    explicit = []
    for filename in _bounded_list(font_paths, 8, "font_paths"):
        path = Path(filename).expanduser()
        try:
            manager.addfont(str(path))
            explicit.append(manager.ttflist[-1].name)
        except (OSError, RuntimeError, ValueError) as error:
            warnings.warn(f"Cannot use font {path.name!r}; using installed fonts ({error}).", UserWarning, stacklevel=4)
    installed = {entry.name for entry in manager.ttflist if Path(entry.fname).is_file()}
    # Hangul in a serif figure is set in a serif Korean face when one is installed.
    hangul = (HANGUL_SERIF + HANGUL_SANS) if family == "serif" else HANGUL_SANS
    if not explicit and not any(name in installed for name in hangul):
        warnings.warn("No Korean font is installed, so Hangul in this figure will not draw; install Noto Sans KR or pass font_paths.",
                      UserWarning, stacklevel=4)
    preferred = [face, *explicit, *hangul, "DejaVu Serif" if family == "serif" else "DejaVu Sans", "DejaVu Sans"]
    available = list(dict.fromkeys(name for name in preferred if name in installed))
    if not available:
        raise RuntimeError("No usable plotting font is installed; provide a local font through font_paths.")
    return available


@contextmanager
def slide_context(look, slot="claim-figure", purpose="talk", accent=None, font_paths=(), portable=True):
    """Apply a deck's template or look to a figure for one of its slides, yielding its ``SlideStyle``.

    ``look`` is the deck's template (folio, signal, margin, phase, ledger, field, vector, proof, atlas,
    focus) or, for a deck without one, its look (notebook, lab, vivid, paper, stage, report); ``slot`` the
    layout the figure goes in (claim-figure, points-figure, figure, comparison, big-number), ``purpose``
    what the deck is for (talk, progress, memo, journal) and ``accent`` the deck's accent, one of
    the look's four (its first when omitted). The canvas is the slot's picture box at
    96 px an inch, so 16 pt in the figure is 16 pt on the slide. Axis names take the
    purpose's caption size and ticks and legends 2 pt less; the colour cycle is
    ``style.series``: the accent for the first series, then a hue of its own for each
    other, none close to the accent, as the slide's own charts.
    Save with ``save_figure(fig, stem, background=style.background)``. Both rcParams
    and the temporary font registrations are restored, including when drawing fails.
    """
    table = _slide_looks()
    styles = {**table["templates"], **table["looks"]}
    _one_of(look, list(styles), "look")
    _one_of(purpose, list(table["purposes"]), "purpose")
    colors, sizes = styles[look], table["purposes"][purpose]
    boxes = colors.get("boxes", table["boxes"])[purpose]
    _one_of(slot, list(boxes), "slot")
    box = boxes[slot]
    hexed = lambda value: f"#{value}"
    accents = [hexed(value) for value in colors["accents"]]
    focus = hexed(str(accent).lstrip("#").upper()) if accent is not None else accents[0]
    _one_of(focus, accents, f"accent for the {look} look")
    background, ramp = hexed(colors["background"]), tuple(hexed(value) for value in colors["ramp"])
    series = tuple(hexed(value) for value in colors["series"][focus.lstrip("#")])
    figsize = (box["w"] / SLIDE_PX_PER_INCH, box["h"] / SLIDE_PX_PER_INCH)
    serif = colors["family"] == "serif"
    manager = font_manager.fontManager
    original_fonts = list(manager.ttflist)
    original_afm = list(manager.afmlist)
    try:
        families = _slide_fonts(colors["family"], font_paths)
        style = SlideStyle(
            look=look, slot=slot, purpose=purpose, background=background, strong=hexed(colors["strong"]),
            body=hexed(colors["body"]), muted=hexed(colors["muted"]), axis=hexed(colors["axis"]), rule=hexed(colors["rule"]),
            focus=focus, ramp=ramp, series=series, categories=tuple([focus, *(color for color in accents if color != focus)]),
            sequential=LinearSegmentedColormap.from_list(f"research-loop-{look}", [background, focus]),
            family=families[0], label_size=sizes["label"], tick_size=sizes["tick"], figsize=figsize,
        )
        with mpl.rc_context(fname=str(STYLE_PATH), rc={
            "figure.figsize": figsize,
            "figure.facecolor": background, "axes.facecolor": background,
            "savefig.facecolor": background, "savefig.edgecolor": background,
            "text.color": style.body, "axes.labelcolor": style.body, "axes.titlecolor": style.strong,
            "axes.edgecolor": style.axis, "xtick.color": style.axis, "ytick.color": style.axis,
            "xtick.labelcolor": style.muted, "ytick.labelcolor": style.muted,
            "axes.spines.left": True, "axes.spines.bottom": True, "axes.spines.top": False, "axes.spines.right": False,
            "grid.color": style.rule,
            "axes.prop_cycle": cycler(color=list(series)),
            "font.family": families, "font.serif" if serif else "font.sans-serif": families,
            "mathtext.fontset": "dejavuserif" if serif else "dejavusans",
            "font.size": sizes["tick"], "axes.labelsize": sizes["label"], "axes.titlesize": sizes["label"],
            "xtick.labelsize": sizes["tick"], "ytick.labelsize": sizes["tick"], "legend.fontsize": sizes["tick"],
            "lines.linewidth": 2.4, "lines.markersize": 6, "legend.frameon": False,
            "svg.fonttype": "path" if portable else "none",
        }):
            yield style
    finally:
        manager.ttflist[:] = original_fonts
        manager.afmlist[:] = original_afm
        manager._findfont_cached.cache_clear()


def _repository_file(name, root):
    """A file named relative to the repository root, as a plot's record keeps it: its name and SHA-256."""
    text = str(name)
    if not text or len(text) > 200 or any(ord(character) < 32 or ord(character) == 127 for character in text):
        raise ValueError("file names must be 1–200 printable characters, relative to the repository")
    if text[0] in "/~\\" or re.match(r"[A-Za-z]:", text):
        raise ValueError(f"{text!r} is an absolute path; name files relative to the repository root")
    if ".." in re.split(r"[/\\]", text):
        raise ValueError(f"{text!r} leaves the repository; name files inside it")
    path = (root / text).resolve()
    try:
        path.relative_to(root)
    except ValueError as error:
        raise ValueError(f"{text!r} resolves outside the repository") from error
    if not path.is_file():
        raise FileNotFoundError(f"{text} is not a file under {root}")
    return {"name": text.replace("\\", "/"), "sha256": _file_metadata(path)["sha256"]}


def figure_record(data, code=None, *, look, slot, commit=None, tool=None, root=None):
    """The ``made`` record a plot block keeps: the data files and code that drew it, and for which look and slot.

    Names are relative to ``root`` (the repository; the working directory when omitted)
    and each file's SHA-256 is computed, so the record can be checked later. Absolute
    paths and paths that leave the repository are refused, so no home directory leaks
    into the page. ``commit`` is the repository's commit; ``tool`` defaults to this
    Matplotlib's version. Pass the result as the plot block's ``made`` when saving it.
    For a template the record names the look it is built on, which is what a page keeps.
    """
    table = _slide_looks()
    templates = table["templates"]
    _one_of(look, [*templates, *table["looks"]], "look")
    _one_of(slot, list(table["boxes"]["talk"]), "slot")
    base = (Path.cwd() if root is None else Path(root).expanduser()).resolve()
    names = _bounded_list([data] if isinstance(data, (str, Path)) else data, 8, "data")
    if not names:
        raise ValueError("data must name 1 to 8 files")
    record = {"data": [_repository_file(name, base) for name in names]}
    if code is not None:
        record["code"] = _repository_file(code, base)
    if commit is not None:
        commit = str(commit).lower()
        if not re.fullmatch(r"[0-9a-f]{7,40}", commit):
            raise ValueError("commit must be 7 to 40 hexadecimal digits")
        record["commit"] = commit
    tool = f"matplotlib {mpl.__version__}" if tool is None else str(tool).strip()
    if not 1 <= len(tool) <= 40:
        raise ValueError("tool must be 1 to 40 characters")
    record["tool"] = tool
    record["look"] = templates[look]["look"] if look in templates else look
    record["slot"], record["date"] = slot, date.today().isoformat()
    return record


def style_axes(ax, grid="y"):
    """Style an existing axes, with faint x/y major grids or no grid."""
    if grid not in ("x", "y", None):
        raise ValueError("grid must be 'x', 'y', or None")
    ax.set_facecolor("white")
    ax.set_axisbelow(True)
    for spine in ax.spines.values():
        spine.set_visible(False)
    ax.tick_params(axis="both", which="both", length=0, colors=TEXT, pad=7)
    ax.xaxis.label.set_color(TEXT)
    ax.yaxis.label.set_color(TEXT)
    ax.grid(False, which="both", axis="both")
    if grid is not None:
        ax.grid(True, which="major", axis=grid, color=GRID, linewidth=0.7, alpha=1.0)
    return ax


def series_style(index):
    """The ``index``-th series' colour, marker and line style (0-7), so series read apart in print and to colour-blind readers.

    Pass it to ``ax.plot(x, y, **series_style(i))``; for bars use only its ``color``. A ninth series
    has no hue of its own: fold the rest into "Other" or split the figure into panels.
    """
    if not isinstance(index, int) or isinstance(index, bool) or not 0 <= index < len(SERIES):
        raise ValueError(f"series_style takes 0 to {len(SERIES) - 1}; fold more series into 'Other' or panels (got {index!r})")
    return {"color": SERIES[index], "marker": MARKERS[index], "linestyle": LINESTYLES[index % len(LINESTYLES)]}


def _finite_values(values, limit=MAX_POINTS):
    original = _bounded_list(values, limit, "values")
    try:
        if not original or any(isinstance(value, (str, bytes, bool)) for value in original):
            raise ValueError
        numbers = [float(value) for value in original]
    except (TypeError, ValueError, OverflowError) as error:
        raise ValueError("values must be a nonempty sequence of finite numbers") from error
    if not all(math.isfinite(value) for value in numbers):
        raise ValueError("values must contain only finite numbers")
    return numbers


def delta_limits(values):
    """Symmetric zero-centered limits; concatenate panel values to share a scale."""
    numbers = _finite_values(values)
    largest = max(abs(value) for value in numbers)
    bound = largest * 1.35 if largest else 1.0
    if not math.isfinite(bound * 2) or bound == 0:
        raise ValueError("value range is too large or small for a finite linear axis; rescale units")
    return _validate_limits((-bound, bound), numbers)


def _validate_limits(limits, numbers):
    try:
        lower, upper = limits
        lower, upper = float(lower), float(upper)
    except (TypeError, ValueError, OverflowError) as error:
        raise ValueError("limits must be two finite increasing numbers") from error
    if not all(math.isfinite(value) for value in (lower, upper, upper - lower)) or lower >= upper:
        raise ValueError("limits must have a finite, positive span")
    if lower > min(0, min(numbers)) or upper < max(0, max(numbers)):
        raise ValueError("limits must include zero and every value; values are never clipped")
    if nonsingular(lower, upper) != (lower, upper):
        raise ValueError("limits are too small for a stable linear axis; rescale units")
    return lower, upper


def label_bars(ax, bars, *, decimals=None):
    """Label unstacked bars with their centres, outside the error caps. Call once per series."""
    if decimals is not None and (type(decimals) is not int or not 0 <= decimals <= 12):
        raise ValueError("decimals must be an integer from 0 to 12")
    vertical = bars.orientation == "vertical"
    patches = _bounded_list(bars.patches, MAX_DELTA_ROWS, "bars")
    if any(p.axes is not ax or (p.get_y() if vertical else p.get_x()) != 0 for p in patches):
        raise ValueError("use the original axes and unstacked bars starting at zero")
    labels = []
    for bar in patches:
        value = float(bar.get_height() if vertical else bar.get_width())
        if math.isnan(value):
            labels.append("")
            continue
        if not math.isfinite(value):
            raise ValueError("bar values must be finite")
        number = str(value).removesuffix(".0") if decimals is None else f"{value:.{decimals}f}"
        labels.append(number.replace("-", "−"))
    if vertical and ax.get_autoscaley_on():
        ax.margins(y=max(.12, ax.margins()[1]))
    elif not vertical and ax.get_autoscalex_on():
        ax.margins(x=max(.12, ax.margins()[0]))
    texts = ax.bar_label(bars, labels=labels, padding=3, fontsize=mpl.rcParams["xtick.labelsize"],
                         color=mpl.rcParams["text.color"], annotation_clip=False)
    for text in texts:
        if not text.get_text():
            text.remove()
        else:
            text._rl_bar_axis = "y" if vertical else "x"
    return [text for text in texts if text.get_text()]


def _fit_bar_labels(fig):
    """Check the actual output size. Try upright numbers first, then rotate crowded groups together."""
    groups = [[t for t in ax.texts if hasattr(t, "_rl_bar_axis")] for ax in fig.axes]
    if not any(groups):
        return

    def crowded(group):
        boxes = [t.get_window_extent().padded(1) for t in group]
        return any(a.overlaps(b) for i, a in enumerate(boxes) for b in boxes[i+1:])

    fig.draw_without_rendering()
    rotated = False
    for group in groups:
        if crowded(group):
            for text in group:
                if text._rl_bar_axis == "y":
                    text.set_rotation(90)
                    rotated = True
    if rotated:
        fig.draw_without_rendering()
    # Measure in display units after rotation. Reserve room on both ends for signed data.
    adjusted = False
    for ax, group in zip(fig.axes, groups):
        for axis, extent, autoscale in (("y", ax.bbox.height, ax.get_autoscaley_on()),
                                        ("x", ax.bbox.width, ax.get_autoscalex_on())):
            texts = [t for t in group if t._rl_bar_axis == axis]
            if not texts or not autoscale:
                continue
            reach = max(getattr(t.get_window_extent(), "height" if axis == "y" else "width")
                        for t in texts) + 6 * fig.dpi / 72
            low, high = ax.dataLim.intervaly if axis == "y" else ax.dataLim.intervalx
            space = extent - reach * (2 if low < 0 < high else 1)
            if space > 0 and reach / space > ax.margins()[int(axis == "y")]:
                ax.margins(**{axis: reach / space})
                adjusted = True
    if adjusted:
        fig.draw_without_rendering()
    for group in groups:
        if crowded(group) or any(not t.axes.bbox.padded(.5).contains(*corner)
                                 for t in group for corner in t.get_window_extent().get_points()):
            raise ValueError("bar labels do not fit at export size; allow headroom, widen or split the plot")


class _DeltaLabel(Annotation):
    """Fit end labels to the current axes size on every render, including export."""

    def _fit(self, renderer):
        width, _, _ = renderer.get_text_width_height_descent(
            self.get_text(), self.get_fontproperties(), ismath=False)
        padding = renderer.points_to_pixels(5)
        bounds = self.axes.bbox
        if width + 2 * padding > bounds.width:
            raise ValueError("delta label does not fit the axes; increase the figure width or split panels")
        endpoint = self.axes.transData.transform(self.xy)[0]
        zero = self.axes.transData.transform((0, self.xy[1]))[0]
        desired = endpoint + padding if self.xy[0] >= 0 else endpoint - padding - width
        left = min(max(desired, bounds.x0 + padding), bounds.x1 - padding - width)
        self.set_position(((left - endpoint) / renderer.points_to_pixels(1), 0))
        inside = min(zero, endpoint) <= left and left + width <= max(zero, endpoint)
        overlaps = left < max(zero, endpoint) and left + width > min(zero, endpoint)
        self.set_color("white" if inside else TEXT)
        self.set_bbox(dict(facecolor="white", edgecolor="none", pad=0.5) if overlaps and not inside else None)

    def draw(self, renderer):
        self._fit(renderer)
        super().draw(renderer)

    def get_window_extent(self, renderer=None):
        if renderer is not None:
            self._fit(renderer)
        return super().get_window_extent(renderer)


def draw_delta_panel(ax, labels, values, title=None, limits=None):
    """Draw horizontal deltas in input order and return the BarContainer.

    Positive values are blue, negative values orange, and zero gray. End labels
    use signed four-significant-digit display (plain ``0`` for zero); bar widths retain
    the input values. Limits default to ``delta_limits(values)``. Supply shared
    limits explicitly for comparisons; insufficient limits raise before drawing.
    """
    numbers = _finite_values(values, MAX_DELTA_ROWS)
    if isinstance(labels, (str, bytes)):
        raise ValueError("labels must be a sequence with one label per value")
    names = _bounded_list(labels, MAX_DELTA_ROWS, "labels")
    if len(names) != len(numbers):
        raise ValueError("labels and values must have the same length")
    if any(not isinstance(label, str) or len(label) > 200 for label in names):
        raise ValueError("labels must contain at most 200 characters each")
    if title is not None and (not isinstance(title, str) or len(title) > 200):
        raise ValueError("title must contain at most 200 characters")
    if ax.get_xscale() != "linear":
        raise ValueError("delta panels require a linear x axis")
    bounds = delta_limits(numbers) if limits is None else _validate_limits(limits, numbers)

    style_axes(ax, grid="x")
    colors = [BLUE if value > 0 else ORANGE if value < 0 else GRAY for value in numbers]
    bars = ax.barh(range(len(numbers)), numbers, height=0.62, color=colors, edgecolor="none", zorder=3)
    ax.set_yticks(range(len(names)), labels=names)
    ax.set_ylim(len(names) - 0.5, -0.5)
    ax.set_xlim(*bounds)
    ax.axvline(0, color="#64748B", linewidth=0.9, zorder=2)
    if title is not None:
        ax.set_title(title, loc="left", color=INK)
    for row, value in enumerate(numbers):
        sign = "−" if value < 0 else "+"
        label = _DeltaLabel(
            "0" if value == 0 else f"{sign} {abs(value):.4g}", xy=(value, row), xytext=(0, 0),
            textcoords="offset points", ha="left", va="center", color=TEXT,
            fontweight="bold", annotation_clip=False, clip_on=False, zorder=4,
        )
        ax.add_artist(label)
    return bars


def _validate_figure(fig, dpi):
    """Check ordinary Matplotlib objects before draw/savefig allocates a canvas."""
    width, height = map(float, fig.get_size_inches())
    if (not all(math.isfinite(value) and value > 0 for value in (width, height))
            or width > 16 or height > 12):
        raise ValueError("figure must fit within 16 × 12 inches; split large panels")
    canvas_dpi = float(fig.dpi)
    if (not math.isfinite(canvas_dpi) or canvas_dpi <= 0
            or width * height * dpi ** 2 > MAX_PIXELS or width * height * canvas_dpi ** 2 > MAX_PIXELS):
        raise ValueError("figure exceeds 12 megapixels; reduce size or DPI")
    if len(fig.axes) > 4:
        raise ValueError("use at most 4 axes per figure; split large panels")
    pending, seen, points, image_values = [fig], set(), 0, 0
    while pending:
        artist = pending.pop()
        if id(artist) in seen:
            continue
        seen.add(id(artist))
        if len(seen) > MAX_ARTISTS:
            raise ValueError("figure exceeds 2000 artists; simplify it")
        children = artist.get_children()
        if len(children) + len(pending) > MAX_ARTISTS:
            raise ValueError("figure exceeds 2000 artists; simplify it")
        pending.extend(children)
        if isinstance(artist, Text) and len(artist.get_text()) > 2000:
            raise ValueError("text exceeds 2000 characters; move prose into the caption")
        if isinstance(artist, Line2D):
            points += max(len(artist.get_xdata()), len(artist.get_ydata()))
        elif isinstance(artist, Collection):
            points += len(artist.get_offsets())
            paths = artist.get_paths()
            if len(paths) > MAX_POINTS:
                raise ValueError("figure exceeds 100000 path/data points; aggregate first")
            points += sum(len(path.vertices) for path in paths)
        elif isinstance(artist, Patch):
            points += len(artist.get_path().vertices)
        elif isinstance(artist, AxesImage):
            image_values += artist.get_array().size
        if points > MAX_POINTS or image_values > MAX_IMAGE_VALUES:
            raise ValueError("figure exceeds 100000 path/data points or 2000000 image values; aggregate first")


def _file_metadata(path):
    digest, size = hashlib.sha256(), 0
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(64 * 1024), b""):
            size += len(chunk)
            digest.update(chunk)
    return {"byteSize": size, "sha256": digest.hexdigest()}


def save_figure(fig, output_stem, *, dpi=300, portable=True, overwrite=False,
                formats=("png",), close=True, background=None):
    """Export a bounded PNG and manifest; opt into PDF/SVG with ``formats``.

    Returns the same dictionary saved to ``<stem>.manifest.json``. Manifest paths
    are filenames relative to that file. Portable SVG outlines text; ``False``
    retains editable SVG text requiring the selected font on the viewing system.
    PDF embeds fonts in either mode. Existing outputs require ``overwrite=True``.
    The figure is saved on white unless ``background`` names its ground (a slide
    figure passes ``style.background``). The figure closes even on failure unless
    ``close=False`` transfers that responsibility to the caller. Use render_guard.py
    for the wall-time limit; this in-process helper cannot bound arbitrary user code
    or memory allocations.
    """
    try:
        return _save_figure(fig, output_stem, dpi=dpi, portable=portable, overwrite=overwrite, formats=formats, background=background)
    finally:
        if close:
            from matplotlib import pyplot as plt
            plt.close(fig)


def _save_figure(fig, output_stem, *, dpi, portable, overwrite, formats, background=None):
    if isinstance(dpi, bool) or not isinstance(dpi, (int, float)) or not math.isfinite(dpi) or not 240 <= dpi <= 600:
        raise ValueError("PNG export dpi must be between 240 and 600")
    try:
        ground = "white" if background is None else to_hex(background)
    except (TypeError, ValueError) as error:
        raise ValueError(f"background must be a colour; got {background!r}") from error
    formats = _bounded_list(formats, 3, "formats")
    if (not formats or any(extension not in ("png", "pdf", "svg") for extension in formats)
            or len(set(formats)) != len(formats) or "png" not in formats):
        raise ValueError("formats must be unique png/pdf/svg values and include png")
    _validate_figure(fig, dpi)
    _fit_bar_labels(fig)
    stem = Path(output_stem).expanduser()
    outputs = {extension: Path(f"{stem}.{extension}") for extension in formats}
    manifest_path = Path(f"{stem}.manifest.json")
    targets = list(outputs.values()) + [manifest_path]
    if not overwrite:
        occupied = [path.name for path in targets if path.exists()]
        if occupied:
            raise FileExistsError(f"Output already exists: {', '.join(occupied)}; use overwrite=True to replace")
    stem.parent.mkdir(parents=True, exist_ok=True)
    manifest = {"pngDpi": dpi, "svgText": "paths" if portable else "editable", "outputs": {}}
    with tempfile.TemporaryDirectory(prefix=".research-plot-", dir=stem.parent) as temporary:
        staged = Path(temporary)
        with mpl.rc_context(rc={"svg.fonttype": "path" if portable else "none", "pdf.fonttype": 42,
                                "savefig.bbox": None}):
            for extension, target in outputs.items():
                output = staged / target.name
                fig.savefig(output, format=extension, dpi=dpi, bbox_inches=None,
                            facecolor=ground, edgecolor=ground, transparent=False)
                manifest["outputs"][extension] = {
                    "path": target.name, **_file_metadata(output),
                }
        (staged / manifest_path.name).write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
        for target in targets:
            (staged / target.name).replace(target)
    return manifest
