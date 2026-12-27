// A data-only paper figure. Source order follows the signal from input to output.
import { SMALLEST, STATES, TONES, flow, legendEntry, unknown } from './flow.mjs';
import { plainText, setText, textSvg, unset } from './flow-text.mjs';

const ink = '#192833', line = '#354955', muted = '#435561';
const blue = '#d9eaf8', green = '#c5e6d5', sand = '#f8e5c1', neutral = '#f0f2f4';
const font = 'Arial,IBM Plex Sans KR,Apple SD Gothic Neo,sans-serif';
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const check = (condition, message) => {
  if (!condition) throw new Error(message);
};
function label(value, max = 28) {
  check(
    typeof value === 'string' && value.trim() && [...value].length <= max && !/[\p{Cc}\p{Cf}]/u.test(value),
    'Use short, single-line labels.',
  );
  return value.trim();
}
function list(value, min, max) {
  check(
    Array.isArray(value) && value.length >= min && value.length <= max,
    'Unexpected number of figure elements.',
  );
  return value;
}
const box = (x, y, w, h, fill = '#fff', stroke = line, r = 3, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.1" ${extra}/>`;
const stroke = (d, extra = '') =>
  `<path d="${d}" fill="none" stroke="${line}" stroke-width="1.25" stroke-linejoin="round" ${extra}/>`;
const words = (x, y, value, size = 13, align = 'middle', weight = 400, fill = ink) =>
  `<text x="${x}" y="${y}" text-anchor="${align}" fill="${fill}" font-size="${size}" font-weight="${weight}">${
    escape(value)
  }</text>`;
// Allocate width for CJK and wide Latin glyphs as well as ordinary Latin labels.
const textWidth = (value, size = 13) =>
  Math.ceil(
    [...value].reduce((w, c) => w + (/[^\u0000-\u02ff]/u.test(c) ? 1.04 : /[MW@%]/.test(c) ? 1 : /[A-Z]/.test(c) ? .8 : /[ ilftjr.,()]/.test(c) ? .38 : .61), 0) * size,
  );
const headUp = (x, y) => `<path d="M${x - 3.4} ${y + 6} L${x} ${y} L${x + 3.4} ${y + 6}Z" fill="${line}"/>`;
const up = (x, bottom, top) => stroke(`M${x} ${bottom} V${top + 4}`) + headUp(x, top);
const pill = (x, y, w, text, fill = '#fff', size = 13) =>
  box(x - w / 2, y - 13, w, 26, fill) + words(x, y + (size > 13 ? size / 3 : 4.4), text, size);
const join = (x, y, symbol, size = 14) =>
  `<circle cx="${x}" cy="${y}" r="10" fill="white" stroke="${line}" stroke-width="1.25"/>` +
  words(x, y + (size === 14 ? 4.5 : 5.5), symbol, size);
const blockWidth = (labels, size) => Math.max(92, ...labels.map((value) => textWidth(value, size) + 22));

// Both views use the same drawing order and geometry. Only the screen carries hit targets.
function component(at, index, name, svg, kind = '', note) {
  // Several labels can share one node in the reader's trace but have different places in the source.
  if (Array.isArray(svg)) return { ...component(at, index, name, svg.map(paper).join(''), kind, note), labels: svg };
  return { at, svg, attrs: `data-arch-node="${index}" data-label="${escape(name)}"` +
    (kind ? ` data-kind="${kind}"` : '') + (note == null ? '' : ` data-note="${escape(label(note, 240))}"`) };
}
const edge = (from, to, svg) => ({ svg, attrs: `data-arch-from="${from}" data-arch-to="${to}"` });
const inset = (owner, svg) => ({ svg, attrs: `data-arch-inset="${owner}"` });
const paper = (part) => (typeof part === 'string' ? part : part.svg).replace(/ data-cell="[^"]*"/g, '');
const screen = (part) => typeof part === 'string' ? part : `<g ${part.attrs}>${part.screen ?? part.svg}</g>`;

// Only the screen carries source paths. A paper-only panel can still be edited without enabling path tracing.
function panelScreen(panel, index, heading, trace) {
  const draw = (part) => {
    if (typeof part === 'string') return part;
    const attrs = [trace && part.attrs, part.at && `data-at="panels[${index}].${part.at}"`].filter(Boolean).join(' ');
    const art = part.labels ? part.labels.map(draw).join('') : trace ? part.screen ?? part.svg : part.svg;
    return attrs ? `<g ${attrs}>${art}</g>` : art;
  };
  return draw({ at: 'title', svg: heading }) + (trace ? panel.parts : panel.printed ?? panel.parts).map(draw).join('');
}

function expansion(d, layers, ref, size) {
  const at = ref(d.of), caption = label(d.title);
  check(layers[at].kind !== 'add', 'Expand a named module.');
  const rows = list(d.rows, 1, 6).map((row) => list(row, 1, 3).map((s) => label(s, 20)));
  const cell = Math.max(58, ...rows.flat().map((s) => textWidth(s, size) + 16)),
    cols = Math.max(...rows.map((r) => r.length));
  const dw = Math.max(cols * cell + (cols - 1) * 9 + 20, textWidth(caption, size) + 28),
    dh = 30 + rows.length * 41;
  return { at, caption, rows, cell, dw, dh };
}

function stack(panel, maxWidth, compact, attentionTitles) {
  const layers = list(panel.layers, 1, 12);
  const details = layers.map(layer => {
    const index = attentionTitles.indexOf(layer.label);
    return layer.kind !== 'add' && attentionTitles.lastIndexOf(layer.label) === index ? index : -1;
  });
  const names = layers.map((layer, i) => label(layer.label) +
    (details[i] < 0 ? '' : ' (' + String.fromCharCode(97 + details[i]) + ')'));
  const ids = layers.map((layer) => layer.id);
  check(
    ids.every((id) => typeof id === 'string' && /^[a-z][a-z0-9_-]{0,23}$/.test(id) && id !== 'input') &&
      new Set(ids).size === ids.length,
    'Use distinct layer IDs.',
  );
  for (const layer of layers) {
    check(['module', 'norm', 'add'].includes(layer.kind ?? 'module'), 'Unknown layer kind.');
  }
  const ref = (id) => {
    const i = ids.indexOf(id);
    check(i >= 0, 'Unknown layer reference.');
    return i;
  };
  const skips = list(panel.skips ?? [], 0, 4).map(({ from, to }) => {
    const a = from === 'input' ? -1 : ref(from), b = ref(to);
    check(a < b && layers[b].kind === 'add', 'A residual joins a later add node.');
    return [a, b];
  });
  // Tall models leave room across the slide. Widen the boxes for larger
  // type while keeping the arrows and the layer pitch independent of it.
  const size = compact ? 18 : 13, small = compact ? 18 : 12;
  const w = blockWidth([panel.input, panel.output, ...names.filter((_, i) => layers[i].kind !== 'add')], size);
  if (panel.repeat) check(Number.isSafeInteger(panel.repeat.count) && panel.repeat.count > 0 && panel.repeat.count <= 4096, 'Use the verified repeat count.');
  const detail = panel.detail && expansion(panel.detail, layers, ref, small);
  const gutter = 12 + (panel.repeat ? textWidth('×' + panel.repeat.count, small) + 12 : 0);
  const body = gutter + skips.length * 12 + w;
  // A callout alongside the model can force the words below 6 pt. Move it
  // underneath instead and keep its dotted leader outside the token path.
  const below = detail && body + 38 + detail.dw > maxWidth;
  const shift = below ? Math.max(0, (detail.dw + 12 - body - 24) / 2) : 0;
  const rail = shift + gutter;
  const x = rail + skips.length * 12 + w / 2, step = compact ? 42 : 54;
  const y = (i) => 2 * step + (layers.length - 1 - i) * step;
  const top = compact ? 42 : 50, bottom = y(-1), right = x + w / 2;
  const marks = [], links = [], nodes = [];
  let width = Math.max(right + 30, textWidth(panel.title, 16) + 36);
  if (panel.repeat) {
    const r = panel.repeat, a = ref(r.from), b = ref(r.to);
    check(
      a <= b,
      'Use the verified repeat range and count.',
    );
    const left = shift + 5, rw = right + 12 - left;
    const pad = compact ? 19 : 25;
    marks.push(box(left, y(b) - pad, rw, y(a) - y(b) + 2 * pad, '#f2f6f8', '#a3b4bf', 5));
    // The count sits in the left margin of the repeated block, clear of the signal.
    marks.push({ at: 'repeat', svg: words(left + 6, y(b) + (compact ? 4 : -7), '×' + r.count, small, 'start', 600, muted) });
  }
  const inputY = bottom, outputY = top;
  nodes.push(component('input', 0, panel.input, pill(x, inputY, w, panel.input, undefined, size)),
    component('output', layers.length + 1, panel.output, pill(x, outputY, w, panel.output, undefined, size)));
  for (const [i, layer] of layers.entries()) {
    const cy = y(i), isAdd = layer.kind === 'add', radius = isAdd ? 10 : 13;
    links.push(edge(i, i + 1, up(x, i ? y(i - 1) - (layers[i - 1].kind === 'add' ? 10 : 13) : inputY - 13, cy + radius)));
    const fill = details[i] >= 0 ? green : layer.kind === 'norm' ? neutral : blue;
    const shape = isAdd ? join(x, cy, '+', compact ? small : 14) : pill(x, cy, w, names[i], fill, size);
    const node = component(`layers[${i}]`, i + 1, layer.label, shape, layer.kind, layer.note);
    if (details[i] >= 0) node.attrs += ` data-arch-detail="${details[i]}"`;
    nodes.push(node);
  }
  links.push(edge(layers.length, layers.length + 1, up(x, y(layers.length - 1) - (layers.at(-1).kind === 'add' ? 10 : 13), outputY + 13)));
  for (const [i, [a, b]] of skips.entries()) {
    const take = (a < 0 ? inputY : y(a)) - (a < 0 || layers[a].kind !== 'add' ? 13 : 10) - 7;
    const lane = rail + i * 12, to = y(b);
    links.push({ at: `skips[${i}]`, ...edge(a + 1, b + 1, stroke(`M${x} ${take} H${lane} V${to} H${x - 14}`) +
      `<circle cx="${x}" cy="${take}" r="2.2" fill="${line}"/><path d="M${x - 16} ${to - 3.4} L${x - 10} ${to} L${
        x - 16
      } ${to + 3.4}Z" fill="${line}"/>`) });
  }
  let height = bottom + 21;
  if (detail) {
    const { at, caption, rows, cell, dw, dh } = detail;
    const dx = below ? Math.max(6, (body + 24 - dw) / 2) : right + 32;
    const dy = below ? height + 20 : Math.max(32, Math.min(y(at) - dh / 2, height - dh - 12));
    const rowY = (j) => dy + dh - 23 - j * 41,
      colX = (j, k) => dx + dw / 2 + (k - (rows[j].length - 1) / 2) * (cell + 9);
    marks.push(inset(at + 1, box(dx, dy, dw, dh, '#fbfcfc', '#81949d', 5, 'stroke-dasharray="3 3"')));
    marks.push({ at: 'detail.title', ...inset(at + 1, words(dx + 12, dy + (compact ? 21 : 18), caption, small, 'start', 600)) });
    links.push(inset(at + 1, stroke(
      below ? `M${right} ${y(at)} H${right + 21} V${dy - 12} H${dx + dw / 2} V${dy}`
        : `M${right} ${y(at)} L${dx} ${Math.max(dy + 8, Math.min(y(at), dy + dh - 8))}`,
      'stroke-dasharray="2 3"',
    )));
    const detailIndex = (row, col) => layers.length + 2 + 3 * row + col;
    rows.forEach((row, j) =>
      row.forEach((s, k) => {
        const cx = colX(j, k), cy = rowY(j);
        nodes.push(component(`detail.rows[${j}][${k}]`, detailIndex(j, k), s, pill(cx, cy, cell, s, 'white', small)));
        if (!j) return;
        const previous = rows[j - 1];
        check(
          previous.length === 1 || row.length === 1 || previous.length === row.length,
          'Use an explicit merge or split between unequal parallel rows.',
        );
        previous.forEach((_, m) => {
          if (previous.length > 1 && row.length > 1 && k !== m) return;
          const lower = colX(j - 1, m), middle = cy + 20;
          links.push(edge(detailIndex(j - 1, m), detailIndex(j, k),
            stroke(`M${lower} ${rowY(j - 1) - 13} V${middle} H${cx} V${cy + 17}`) + headUp(cx, cy + 13)));
        });
      })
    );
    width = Math.max(width, dx + dw + 6);
    height = Math.max(height, dy + dh + 14);
  }
  const smallest = panel.repeat || detail ? small : size;
  return { width, height, smallest, parts: [...marks, ...links, ...nodes] };
}

function routing(panel, maxWidth) {
  const experts = list(panel.experts, 2, 8);
  for (const e of experts) {
    label(e.label, 18);
    check(['active', 'inactive', 'shared'].includes(e.role), 'Experts need active, inactive or shared roles.');
  }
  const router = label(panel.router ?? 'Router'), active = experts.filter((e) => e.role === 'active').length;
  check(active > 0, 'Show at least one routed selection.');
  // In a narrow column give up spare box padding before reducing type.
  const gap = 10, outer = 32;
  const available = Math.floor((maxWidth - outer - (experts.length - 1) * gap) / experts.length);
  const cell = Math.max(42, Math.min(51, available), ...experts.map((e) => textWidth(e.label, 12) + 15));
  const width = Math.max(
      210,
      experts.length * (cell + gap) - gap + outer,
      textWidth(panel.title, 16) + 36,
      blockWidth([panel.input, panel.output, router + ' · k=' + active]) + 38,
    ),
    height = 279;
  const mid = width / 2, inputY = 255, routerY = 197, expertY = 141, mergeY = 91, outputY = 46;
  const ew = blockWidth([panel.input, panel.output]), rw = blockWidth([router + ' · k=' + active]);
  const sum = experts.length + 2;
  const lines = [edge(0, 1, up(mid, inputY - 13, routerY + 13)), edge(sum, sum + 1, up(mid, mergeY - 10, outputY + 13))];
  const nodes = [component('input', 0, panel.input, pill(mid, inputY, ew, panel.input)),
    component('router', 1, router, pill(mid, routerY, rw, router + ' · k=' + active, sand)),
    component('experts', sum, 'Σ', join(mid, mergeY, 'Σ')), component('output', sum + 1, panel.output, pill(mid, outputY, ew, panel.output))];
  // Always-on branches enter from the sides. Keep the source order of
  // routed experts, and keep every ID stable for keyboard exploration.
  const middle = (experts.length - 1) / 2;
  const flank = i => experts[i].role === 'shared' ? (i <= middle ? -1 : 1) : 0;
  const order = experts.map((_, i) => i).sort((a, b) => flank(a) - flank(b));
  // A diagonal fan can collapse to one hairline when the two outermost
  // neighbours run. Route wider banks on two levels with explicit junctions.
  const wide = experts.length > 3, split = expertY + 28, collect = mergeY + 23;
  const inputs = [mid], outputs = [mid], left = [8], right = [width - 8];
  const printLines = [...lines], junctions = [];
  // Only token paths that run are solid; unselected experts have no token path.
  experts.forEach((e, i) => {
    const x = mid + (order.indexOf(i) - middle) * (cell + gap), shared = e.role === 'shared';
    const shape = e.role === 'inactive'
      ? box(x - cell / 2, expertY - 13, cell, 26, '#fff', '#77858d', 3, 'stroke-dasharray="4 3"') +
        words(x, expertY + 4, e.label, 12, 'middle', 400, muted)
      : pill(x, expertY, cell, e.label, shared ? green : blue, 12);
    nodes.push(component(`experts[${i}]`, i + 2, e.label, shape, e.role, e.note));
    if (e.role === 'inactive') return;
    let branch;
    if (shared) {
      const lane = x <= mid ? 8 : width - 8;
      (x <= mid ? left : right).push(x);
      branch = stroke(`M${mid} ${inputY - 22} H${lane} V${expertY + 24} H${x} V${expertY + 18}`) +
        `<circle cx="${mid}" cy="${inputY - 22}" r="2.2" fill="${line}"/>`;
    } else if (wide) {
      inputs.push(x);
      branch = stroke(`M${mid} ${routerY - 13} V${split} H${x} V${expertY + 18}`);
    } else {
      branch = stroke(`M${mid} ${routerY - 13} L${x} ${expertY + 24} V${expertY + 18}`);
    }
    if (wide) {
      outputs.push(x);
      printLines.push(up(x, shared ? expertY + 24 : split, expertY + 13), stroke(`M${x} ${expertY - 13} V${collect}`));
    }
    const route = wide ? `V${collect} H${mid}` : `L${mid} ${mergeY + 18}`;
    lines.push(edge(shared ? 0 : 1, i + 2, branch + headUp(x, expertY + 13)),
      edge(i + 2, sum, stroke(`M${x} ${expertY - 13} ${route} V${mergeY + 14}`) + headUp(mid, mergeY + 10)));
  });
  if (!wide) return { width, height, smallest: 12, parts: [...lines, ...nodes] };
  // The reader needs complete paths for highlighting. Print each common
  // segment and arrowhead once, even when eight routes share it.
  function rail(points, y) {
    points.sort((a, b) => a - b);
    if (points[0] !== points.at(-1)) printLines.push(stroke(`M${points[0]} ${y} H${points.at(-1)}`));
    for (const x of new Set(points.slice(1, -1))) {
      junctions.push(`<circle cx="${x}" cy="${y}" r="2.1" fill="${line}"/>`);
    }
  }
  printLines.push(stroke(`M${mid} ${routerY - 13} V${split}`), up(mid, collect, mergeY + 10));
  rail(inputs, split);
  rail(outputs, collect);
  for (const side of [left, right]) {
    if (side.length < 2) continue;
    printLines.push(stroke(`M${mid} ${inputY - 22} H${side[0]} V${expertY + 24}`));
    rail(side, expertY + 24);
  }
  if (left.length + right.length > 2) printLines.push(`<circle cx="${mid}" cy="${inputY - 22}" r="2.2" fill="${line}"/>`);
  return { width, height, smallest: 12, parts: [...lines, ...junctions, ...nodes], printed: [...printLines, ...junctions, ...nodes] };
}

// One explicit mask per query. Equal scores, exclusions and varying group
// sizes stay exactly as recorded. Screen edges ARE the outlined cells.
function selection(panel) {
  const columns = list(panel.columns, 2, 8).map(c => label(c, 4));
  const unique = values => new Set(values).size === values.length;
  check(unique(columns), 'Use distinct candidate labels.');
  const rows = list(panel.rows, 1, 8).map(row => {
    const name = label(row.label, 4);
    const scores = list(row.scores, columns.length, columns.length);
    check(scores.every(v => v === null || (Number.isFinite(v) && String(v).length <= 6 && !String(v).includes('e'))),
      'Supply short numeric scores. Use null only for excluded entries.');
    const chosen = list(row.selected, 1, columns.length).map(c => label(c, 4));
    check(unique(chosen) && chosen.every(c => columns.includes(c) && scores[columns.indexOf(c)] !== null),
      'Only distinct candidates with a score can be selected.');
    const values = scores.map(v => v === null ? '–' : String(v));
    const members = chosen.join(', ');
    const pairs = chosen.map(c => c + ' = ' + values[columns.indexOf(c)]).join(', ');
    const note = row.note == null ? '' : ' · ' + label(row.note, 100);
    return { name, values, chosen, members, description: pairs + note };
  });
  check(unique(rows.map(r => r.name)), 'Use distinct query labels.');
  const n = columns.length, rule = label(panel.rule);
  const maxText = texts => Math.max(...texts.map(t => textWidth(t)));
  const left = 22 + maxText(rows.map(r => r.name));
  const cell = Math.max(39, 12 + maxText([...columns, ...rows.flatMap(r => r.values)]), Math.ceil((textWidth(panel.input) + 16) / n));
  const end = left + n * cell, width = Math.max(80, 22 + maxText([panel.output, rule, ...rows.map(r => r.members)]));
  const right = end + 35, center = right + width / 2;
  const parts = [{ at: 'input', svg: words(left + n * cell / 2, 42, panel.input, 13, 'middle', 600) },
    { at: 'output', svg: words(center, 42, panel.output, 13, 'middle', 600) },
    { at: 'rule', svg: words(center, 65, rule, 12, 'middle', 400, muted) }];
  columns.forEach((c, j) => {
    const x = left + j * cell;
    const matches = rows.filter(row => row.chosen.includes(c))
      .map(row => row.name + ' = ' + row.values[j]).join(', ');
    parts.push(component(`columns[${j}]`, j, panel.input + ' ' + c,
      box(x + 1, 49, cell - 3, 23, '#fff', '#fff') + words(x + cell / 2, 65, c, 13, 'middle', 600), 'candidate', matches || undefined));
  });
  rows.forEach((row, i) => {
    const y = 89 + i * 30, index = n + i;
    const route = stroke(`M${end + 4} ${y} H${right - 10}`) +
      `<path d="M${right - 12} ${y - 3} l6 3 -6 3Z" fill="${line}"/>`;
    const name = box(3, y - 12, left - 6, 24, '#fff', '#fff') + words(left / 2, y + 4.4, row.name, 13, 'middle', 600);
    const group = box(right, y - 12, width, 24, green) + words(center, y + 4.4, row.members, 13, 'middle', 600);
    const cells = row.values.map((v, j) => {
      const x = left + j * cell, active = row.chosen.includes(columns[j]);
      const art = box(x + 1, y - 12, cell - 3, 24, active ? blue : neutral, active ? line : neutral, 2) +
        words(x + cell / 2, y + 4.4, v, 13, 'middle', active ? 600 : 400, active ? ink : muted);
      return active ? edge(j, index, art) : art;
    });
    // A score belongs to the row's hit target, including a highlighted edge.
    const art = draw => name + '<g>' + cells.map(draw).join('') + '</g>' + route + group;
    parts.push({ ...component(`rows[${i}]`, index, panel.output + ' ' + row.name, art(paper), 'selection', row.description), screen: art(screen) });
  });
  const description = rows.map(r => r.name + ': ' + r.values.join(', ') + ' → ' + r.members).join(' · ');
  return { width: right + width + 5, height: 78 + rows.length * 30, smallest: 12, parts,
    description: [panel.input, columns.join(', '), rule, panel.output, description].join(' · ') };
}

// Zero is an empty position.
// The same row/column code is used for the facets and the selectable paper plate.
const colours = ['#f1f4f7', '#32699a', '#afdbc9', '#f5b55d'];
function cells(code, max) {
  check(typeof code === 'string' && /^[0-3]{1,12}$/.test(code) && [...code].every(c => +c <= max),
    'Use 1–12 digits per line. 0 is empty, other digits need a legend entry.');
  return code;
}
function tiles(code, x, y, step, palette) {
  return [...code].map((c, j) => box(x + j * step, y, step - 1, step - 1, palette[c], 'none', 0)).join('');
}

// A row is a query, a column is a key. The fan and the strip are projections
// of the very same row. No causal window, diagonal or special token is assumed.
function mask(panel) {
  const rows = list(panel.mask, 2, 12), n = rows.length, focus = panel.focus ?? n;
  check(Number.isInteger(focus) && focus >= 1 && focus <= n, 'focus is a one-based query index.');
  check(rows.every(r => cells(r, 1).length === n && r.includes('1')), 'Supply a square binary mask with a key in every row.');
  // Keep space for two-digit key labels through K12.
  const step = 26, side = step * n;
  const key = j => panel.input + (j + 1), query = i => panel.output + (i + 1);
  const left = textWidth(query(n - 1)) + 14, top = 50, bottom = top + side + 9, mid = left + side / 2;
  check(textWidth(key(n - 1), 12) < step + 1, 'Use a shorter key symbol for this mask.');
  const parts = [], active = rows[focus - 1], description = [];
  for (let j = 0; j < n; j++) {
    const x = left + j * step, cx = x + (step - 1) / 2, used = active[j] === '1';
    const token = box(x, bottom, step - 1, 18, used ? colours[1] : '#fff', used ? '#fff' : '#aebdc9', 1,
      used ? '' : 'stroke-dasharray="3 2"');
    parts.push(component('', j, key(j), [{ at: 'input', svg: words(cx, top - 7, key(j), 12) }, { at: 'input', svg: token }]));
    if (used) parts.push(edge(j, n + focus - 1,
      stroke(`M${cx} ${bottom + 18} C${cx} ${bottom + 39} ${mid} ${bottom + 22} ${mid} ${bottom + 44}`)));
  }
  rows.forEach((row, i) => {
    const y = top + i * step, chosen = i + 1 === focus;
    const keys = [...row].flatMap((v, j) => v === '1' ? [key(j)] : []);
    description.push(query(i) + ' ← ' + keys.join(', '));
    const marks = [...row].map((v, j) => {
      const rect = box(left + j * step, y, step - 1, step - 1,
        v === '0' ? colours[0] : chosen ? colours[1] : '#91bdde', 'none', 0);
      return v === '1' && !chosen ? edge(j, n + i, rect) : rect;
    });
    const art = draw => box(2, y, left + side - 2, step, 'none', 'none', 0) +
      words(left - 7, y + step / 2 + 4, query(i), 12, 'end', chosen ? 700 : 400, chosen ? ink : muted) +
      '<g>' + marks.map(draw).join('') + '</g>' +
      (chosen ? `<path d="M${left + side + 2} ${y + step / 2}l7 -4v8Z" fill="${ink}"/>` : '');
    parts.push({ ...component(`mask[${i}]`, n + i, query(i), art(paper), chosen ? 'selection' : 'query'), screen: art(screen) });
  });
  parts.push({ at: 'output', svg: `<path d="M${mid - 4} ${bottom + 40}h8l-4 7Z" fill="${ink}"/>` + words(mid, bottom + 62, query(focus - 1), 14, 'middle', 600) });
  return { width: left + side + 13, height: bottom + 68, smallest: 12, parts, description: description.join(' · ') };
}

// Prepare all variants together. Align homologous operands and keep one
// physical scale, even when just two rows survive in a comparison panel.
function tensors(panels) {
  const widths = [];
  let depth = 0;
  const plans = panels.map(panel => {
    const legend = list(panel.legend, 1, 3).map(name => label(name, 18));
    const stages = list(panel.stages, 2, 6);
    const items = [];
    function operand(item, name, stage, sign) {
      const keys = ['rows','cols','grid'].filter(k => item[k] != null);
      check(keys.length === 1, 'Each tensor needs exactly one of rows, cols or grid.');
      const axis = keys[0];
      const data = axis === 'grid' ? list(item.grid, 1, 12).map(r => cells(r, legend.length)) : [cells(item[axis], legend.length)];
      const n = data[0].length;
      check(data.every(r => r.length === n), 'A tensor grid must be rectangular.');
      const h = axis === 'rows' ? n * 12 : axis === 'cols' ? 29 : data.length * 12;
      const w = axis === 'rows' ? 29 : n * 12;
      const i = items.length;
      const indices = item.indices == null ? undefined : list(item.indices, h / 12, h / 12);
      if (indices) check(axis !== 'cols' && new Set(indices).size === indices.length &&
        indices.every(k => Number.isInteger(k) && k > 0 && k <= 99), 'Use one distinct row number (1–99) per row.');
      widths[i] = Math.max(widths[i] || 0, w + (indices ? (indices.some(k => k > 9) ? 44 : 30) : 10), textWidth(name, 15) + 4);
      depth = Math.max(depth, h);
      items.push({ name, axis, data, w, h, stage, sign, indices, note: item.note });
    }
    stages.forEach((s, i) => {
      const last = i === stages.length - 1;
      const name = !i ? panel.input : last ? panel.output : label(s.label, 16);
      check(s.label == null || s.label === name, 'The first and last tensor names come from input and output.');
      operand(s, name, i, i ? '→' : '');
      if (s.with != null || s.op != null) {
        check(!last && ['×', '+', '⊙'].includes(s.op) && s.with, 'Supply a binary op, its with operand and a following result.');
        operand(s.with, label(s.with.label, 16), i, s.op);
      }
    });
    return { items, legend };
  });
  return plans.map(({ items, legend }) => {
    const parts = [], mid = 61 + depth / 2, base = 80 + depth;
    const keyWidths = legend.map(s => textWidth(s) + 32);
    const keyWidth = keyWidths.reduce((a,b) => a + b);
    const gap = 26, span = widths.slice(0, items.length).reduce((a, b) => a + b + gap, 0);
    const width = Math.max(span, keyWidth);
    let x = (width - span + gap) / 2;
    items.forEach(({ name, axis, data, w, h, stage, sign, indices, note }, i) => {
      const cx = x + widths[i] / 2, a = cx - w / 2 - (axis === 'grid' ? 0 : 4), b = mid - h / 2;
      if (sign === '→') {
        const arrow = stroke(`M${x - 24} ${mid}h16`) + `<path d="M${x - 11} ${mid - 4}l8 4 -8 4Z" fill="${line}"/>`;
        // Both operands feed the next tensor. Never connect the left operand to the right.
        if (items[i - 2]?.stage === stage - 1) {
          const opX = x - widths[i - 1] - 1.5 * gap;
          parts.push(edge(i - 2, i, words(opX, mid + 6, items[i - 1].sign, 20)));
        }
        parts.push(edge(i - 1, i, arrow));
      }
      let art = '';
      if (axis === 'grid') {
        art = data.map((r, j) => tiles(r, a, b + j * 12, 12, colours)).join('');
      } else {
        const vertical = axis === 'rows';
        [...data[0]].forEach((c, j) => {
          const u = a + (vertical ? 0 : j * 12), v = b + (vertical ? j * 12 : 0);
          const fill = colours[c], dx = vertical ? w : 12, dy = vertical ? 12 : h;
          const facet = d => `<path d="${d}" fill="${fill}" stroke="#34495c" stroke-width=".75"/>`;
          art += facet(`M${u} ${v}h${dx}v${dy}h-${dx}Z`);
          if (!vertical || !j) art += facet(`M${u} ${v}l9 -7h${dx}l-9 7Z`) +
            `<path d="M${u} ${v}l9 -7h${dx}l-9 7Z" fill="white" opacity=".28"/>`;
          if (vertical || j === data[0].length - 1) art += facet(`M${u + dx} ${v}l9 -7v${dy}l-9 7Z`) +
            `<path d="M${u + dx} ${v}l9 -7v${dy}l-9 7Z" fill="#132030" opacity=".17"/>`;
        });
      }
      parts.push(component(`stages[${stage}]${sign && sign !== '→' ? '.with' : ''}`, i, name, box(x, 24, widths[i], 40 + depth, 'none', 'none') +
        words(cx, 40, name, 15, 'middle', 600) +
        (indices ?? []).map((id,j) => words(a - 4, b + j * 12 + 10, id, 12, 'end', 400, muted)).join('') + '<g>' + art + '</g>', 'tensor', note));
      x += widths[i] + gap;
    });
    x = (width - keyWidth) / 2 + 5;
    legend.forEach((s,i) => {
      parts.push({ at: `legend[${i}]`, svg: box(x, base - 10, 12, 12, colours[i + 1], line, 0) + words(x + 18, base, s, 13, 'start') });
      x += keyWidths[i];
    });
    return { width, height: base + 7, smallest: items.some(t => t.indices) ? 12 : 13, parts, description: items.map(t =>
      t.sign + ' ' + t.name + (t.indices ? ' [' + t.indices.join(',') + ']' : '') + ' (' + t.axis + ' ' + t.data.join('/') + ')').join(' ') + ' · ' +
      legend.map((s, i) => (i + 1) + ' = ' + s).join(', ') };
  });
}

// Two KV banks, one normalization. Equal query names denote one shared
// projection. The strips are schematic vectors, not sampled probabilities.
function jointAttention(panel) {
  const banks = list(panel.banks, 2, 2);
  for (const b of banks) {
    for (const name of [b.label, b.source, b.query]) check(textWidth(label(name, 12)) <= 72 && name === name.trim(), 'Shorten the attention labels.');
  }
  check(banks[0].label !== banks[1].label, 'Name the two banks separately.');
  const shared = banks[0].query === banks[1].query;
  const mid = 146, parts = [];
  const wire = (a,b,x,y,u,v) => parts.push(edge(a,b,stroke(`M${x} ${y}V${(y+v)/2}H${u}V${v+4}`) + headUp(u,v)));
  const named = (at, id, x, y, name) => {
    const w = textWidth(name) + 4;
    parts.push(component(at, id, name, box(x-w/2,y-14,w,18,'none','none') + words(x,y,name,13,'middle',600)));
  };
  check(Math.max(textWidth(panel.input), textWidth(panel.output)) < 112, 'Shorten the endpoints.');
  // Node IDs are also the explorer's keyboard order. Visit all inputs before their consumers.
  named('input',0,mid,298,panel.input);
  banks.forEach(({ label: name, source, query, note }, i) => {
    const dir = i ? 1 : -1, bx = mid + dir * 106, x = mid + dir * 42;
    const qx = shared ? mid : x, q = shared ? 3 : 3+i, origin = 1+i;
    const k = 5+i, score = 7+i, v = 10+i, mix = 12+i;
    const colour = i ? '#ac502b' : colours[1], fill = i ? '#ffdfbf' : blue;
    if (!shared || !i) {
      wire(0,q,mid,284,qx,264);
      named(`banks[${i}].query`,q,qx,260,query);
    }
    wire(q,score,qx,246,x,227);
    parts.push(component('',origin,name + ' · ' + source, [
      { at: `banks[${i}]`, svg: words(bx,280,name,13,'middle',600,colour) },
      { at: `banks[${i}].source`, svg: words(bx,298,source,13,'middle',400,muted) }]));
    wire(origin,k,bx,266,bx,231);
    // Enter V from the side so the bypass never crosses the weight label.
    parts.push(edge(origin,v,stroke(`M${bx} 253h${dir*30}V100H${bx+dir*24}`) +
      `<path d="M${bx+dir*21} 100l${dir*6} -3v6Z" fill="${line}"/>`));
    for (const [id,y,symbol] of [[k,216,'Kᵀ'],[v,100,'V']]) {
      const plate = [8,4,0].map(d => box(bx-20+d,y-14-d,32,28,fill,colour,0)).join('') +
        words(bx-4,y+5,symbol,15,'middle',600,colour);
      parts.push(component(`banks[${i}]`,id,name + ' ' + symbol,plate,'bank',source));
      parts.push(edge(id,id === k ? score : mix,stroke(`M${bx-dir*21} ${y}H${x+dir*14}`) +
        `<path d="M${x+dir*11} ${y}l${dir*6} -3v6Z" fill="${line}"/>`));
    }

    parts.push(component(`banks[${i}]`,score,query + ' × ' + name + ' Kᵀ',join(x,216,'×'),'score',note));
    wire(score,9,x,205,x,191);
    wire(9,mix,x,134,x,111);
    parts.push(component(`banks[${i}]`,mix,(panel.weights ?? 'Weights') + ' × ' + name + ' V',join(x,100,'×')));
    parts.push(edge(mix,14,stroke(`M${x} 89V68H${mid+dir*14}`) +
      `<path d="M${mid+dir*11} 68l${dir*6} -3v6Z" fill="${line}"/>`));
  });
  const ribbon = y => box(mid-70,y,70,9,blue,colours[1],0) + box(mid,y,70,9,'#ffdfbf','#ac502b',0);
  const key = (name, y) => {
    check(textWidth(label(name), 13) <= 55, 'Shorten the score and weight labels.');
    return words(70,y,name,13,'end',500);
  };
  parts.push(component('banks',9,'softmax',ribbon(181) + key(panel.scores ?? 'Scores',190) +
    words(mid,167,'softmax',14,'middle',600) + ribbon(135) + key(panel.weights ?? 'Weights',144),'softmax',panel.note));
  parts.push(component('banks',14,'Σ',join(mid,68,'+')));
  wire(14,15,mid,57,mid,45);
  named('output',15,mid,41,panel.output);
  return { width:292, height:308, smallest:13, parts, description: panel.input + ' → softmax(' +
    banks.map(b => b.query + ' × Kᵀ[' + b.label + ', ' + b.source + ']').join(' | ') + ') → Σ αV → ' + panel.output };
}

// At most six panels: try each possible break between neighbours. A shared scale
// keeps the same symbol and line weight in every panel, including the last row.
function compose(panels, mm, smallest, frame, targetPt = 6, legend = []) {
  const gap = 16, points = mm * 72 / 25.4;
  let best;
  for (let cut = 0; cut < 1 << (panels.length - 1); cut++) {
    const rows = [];
    for (const [i, panel] of panels.entries()) {
      if (!i || (cut & (1 << (i - 1)))) rows.push({ panels: [], w: 0, h: 0 });
      const row = rows.at(-1);
      row.w += panel.width + (row.w ? gap : 0);
      row.h = Math.max(row.h, panel.height);
      row.panels.push(panel);
    }
    // A flow is not blown up on paper: its labels stay at ten points or less, with white beside it.
    const least = panels[0].foot && !frame ? 13 * points / Math.max(10, targetPt * 13 / smallest) : 0;
    const key = legendRows(legend, Math.max(...rows.map(r => r.w))), w = Math.max(...rows.map(r => r.w), key.w, least);
    const h = rows.reduce((total, row) => total + row.h + gap, -gap) + key.h;
    // A projector has a fixed height too. Maximise the smallest type in the
    // actual slide slot, without distorting a single panel or changing order.
    if (frame) {
      const scale = Math.min(frame.w / w, frame.h / h);
      // Panels of one make are compared: one of them beside another panel and the next below is worth a little less.
      const torn = rows.slice(1).some(({ panels: [first, ...rest] }, k) => first.make && first.make === rows[k].panels.at(-1).make && [...rows[k].panels, ...rest].some(p => p.make !== first.make));
      const worth = scale * (torn ? .85 : 1);
      if (!best || worth > best.worth) best = { rows, w, h, scale, worth, key, small: smallest * scale * .75 };
      continue;
    }
    // Prefer readable labels at the selected final size, keeping panels in source order.
    const small = smallest * points / w;
    const penalty = Math.max(0, targetPt - small) * 100 + Math.max(0, mm * h / w - 235) / 8
      + Math.abs(targetPt + 1 - 13 * points / w) + rows.length / 2;
    if (!best || penalty < best.penalty) best = { rows, w, h, penalty, key, small };
  }
  const { w, h, rows, key } = best;
  let y = 0, art = '';
  for (const row of rows) {
    let x = (w - row.w) / 2;
    for (const panel of row.panels) {
      art += `<g transform="translate(${x},${y + (panel.foot ? row.h - panel.height : 0)})">${panel.art}</g>`;
      x += panel.width + gap;
    }
    y += row.h + gap;
  }
  return { w, h, art: art + key.art((w - key.w) / 2, y - gap), minFontPt: best.small, scale: best.scale, penalty: best.penalty };
}

// What the states of the cells mean stands once, under all panels.
function legendRows(entries, width) {
  if (!entries.length) return { w: 0, h: 0, art: () => '' };
  const gap = 22, rows = [];
  for (const entry of entries) {
    if (!rows.length || rows.at(-1).w + gap + entry.width > Math.max(width - 16, entry.width)) rows.push({ w: -gap, entries: [] });
    rows.at(-1).w += gap + entry.width;
    rows.at(-1).entries.push(entry);
  }
  const w = Math.max(...rows.map(r => r.w)) + 16;
  return { w, h: rows.length * 21 + 10, art: (left, top) => rows.map((row, i) => {
    let x = left + (w - row.w) / 2;
    return row.entries.map(entry => { const art = entry.art(x, top + 4 + i * 21); x += entry.width + gap; return art; }).join('');
  }).join('') };
}

function svg(w, h, art, alt, attrs = '', mm) {
  const width = mm ? mm + 'mm' : w, height = mm ? Number((mm * h / w).toFixed(3)) + 'mm' : h;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${w} ${h}"${attrs} role="img" aria-label="${
    escape(alt)
  }" font-family="${font}"><title>${
    escape(alt)
  }</title><rect width="100%" height="100%" fill="white"/>${art}</svg>`;
}

// A row of names has no choice to trace. Judge only validated source, never
// infer an edge from similar words, and keep old vectors and reader notes.
function isSequence(p) {
  return p.kind === 'stack' && !p.skips?.length && !(p.repeat?.count > 1) &&
    !p.detail?.rows?.some(row => row.length > 1);
}
function alternative(p, q) {
  return p !== q && q.kind === 'stack' && p.input === q.input && p.output === q.output &&
    p.layers.length === q.layers.length &&
    p.layers.filter((l, i) => l.label !== q.layers[i].label).length === 1;
}
function sequenceIssue(panels) {
  const i = panels.findIndex(p => isSequence(p) && (p.layers.length >= 3 || panels.length > 1) &&
    !panels.some(q => alternative(p, q)));
  if (i >= 0) return `Panel ${i + 1} is a list of steps. Use prose or a table for a sequence. To show a mechanism, draw the verified split, merge, repetition or selection. For dependent stages use a flow panel that carries one real input through them. Never invent links or counts.`;
}

const several = (value, what, test) => {
  if (value === undefined) return;
  check(test, what);
  return value;
};

function prepare(source, forScreen, limit, compact = false, room = limit, lie = false) {
  check(typeof source === 'string' && source.length <= 24000, 'Figure source exceeds 24,000 characters.');
  const spec = JSON.parse(source);
  check(spec && spec.version === 1, 'Expected architecture version 1.');
  const explore = forScreen && spec.interactive !== false;
  const title = label(spec.title, 64);
  const raw = list(spec.panels, 1, 6);
  const legend = several(spec.legend, 'legend explains the states of the cells (0 to 5, -) and the colours of the boxes: {"1":"Kept","-":"Dropped","blue":"Trained"}.',
    spec.legend && typeof spec.legend === 'object' && Object.entries(spec.legend).every(([key, meaning]) => (key in STATES || key in TONES) && typeof meaning === 'string' && meaning.trim() && meaning.length <= 60));
  const steps = several(spec.steps, 'steps is a list of 1 to 9 sentences of at most 240 characters.',
    Array.isArray(spec.steps) && spec.steps.length > 0 && spec.steps.length < 10 && spec.steps.every(s => typeof s === 'string' && s.trim() && s.length <= 240));
  const caption = several(spec.caption, 'caption is a text of 1 to 600 characters.', typeof spec.caption === 'string' && spec.caption.trim() && spec.caption.length <= 600);
  const scales = new Map(), flows = raw.map((panel, i) => panel.kind === 'flow' ? flow(panel, `panels[${i}]`, { legend, steps, scales }) : undefined);
  const odd = unset([spec.title, caption ?? '', ...raw.map(p => p.kind === 'flow' && p.title || ''), ...Object.values(legend ?? {}), ...(steps ?? [])].join('\n'));
  check(!odd, unknown(odd));
  steps?.forEach((_, i) => check(flows.some(f => f?.steps.has(i + 1)), `No part carries step ${i + 1}. Give one "step":${i + 1}, or drop its sentence.`));
  for (const panel of raw.filter(p => p.kind !== 'flow')) {
    label(panel.input, panel.kind === 'mask' ? 3 : 28);
    label(panel.output, panel.kind === 'mask' ? 3 : 28);
  }
  const attentionTitles = raw.map(p => p.kind === 'joint-attention' ? p.title : null);
  const plates = tensors(raw.filter(p => p.kind === 'tensor'));
  const plate = raw.some(p => ['mask', 'tensor', 'joint-attention'].includes(p.kind));
  // In a figure of flows alone, a panel's name stands under it. Beside other kinds it keeps their place, above.
  const under = flows.every(Boolean);
  const laid = flows.map(f => f?.draw(room, lie));
  // A list that must stand upright in one panel stands upright in every panel of the same make: they are compared.
  flows.forEach((f, i) => {
    const upright = new Set(flows.flatMap((g, k) => f && g?.make === f.make ? [...laid[k].turned] : []));
    if (upright.size > laid[i]?.turned.size) laid[i] = f.draw(room, lie, upright);
  });
  const panels = raw.map((panel, i) => {
    if (raw.length > 1 || panel.kind !== 'flow' || panel.title) label(panel.title, panel.kind === 'flow' ? 60 : 40);
    if (flows[i]) {
      const part = laid[i], name = raw.length > 1 && setText(`(${String.fromCharCode(97 + i)}) ${panel.title}`, 13, { max: Math.max(part.width - 8, 170), balance: true });
      const width = Math.max(part.width, name ? name.w + 16 : 0), side = (width - part.width) / 2, top = name && !under ? name.h + 6 : 0;
      const middle = name && Math.min(width - name.w / 2 - 8, Math.max(name.w / 2 + 8, side + part.axis));
      const heading = name ? under ? textSvg(name, middle, part.height + 2) : textSvg(name, 8, 4, { anchor: 'start', weight: 600 }) : '';
      const move = side || top ? svg => `<g transform="translate(${side},${top})">${svg}</g>` : svg => svg;
      const art = move(part.parts.map(paper).join('')) + heading;
      return { make: flows[i].make, width, height: part.height + (name ? name.h + 6 : 0), foot: under, smallest: part.smallest, art, description: flows[i].description,
        screenArt: forScreen ? move(part.parts.map(screen).join('')) + (heading && `<g data-at="panels[${i}].title">${heading}</g>`) : art, title: panel.title || title };
    }
    check(['stack', 'routing', 'selection', 'mask', 'tensor', 'joint-attention'].includes(panel.kind), 'Unknown panel kind.');
    const part = panel.kind === 'joint-attention' ? jointAttention(panel)
      : panel.kind === 'tensor' ? plates.shift() : panel.kind === 'mask' ? mask(panel)
      : panel.kind === 'stack' ? stack(panel, limit, compact, attentionTitles)
      : panel.kind === 'selection' ? selection(panel) : routing(panel, limit);
    const heading = String.fromCharCode(97 + i);
    const large = compact && panel.kind === 'stack', size = large ? 19 : 14, baseline = large ? 20 : 16;
    const headingArt = plate ? words(6, baseline, (spec.panels.length > 1 ? '(' + heading + ')  ' : '') + panel.title, size, 'start', 600)
      : (spec.panels.length > 1 ? words(6, baseline, heading, size + 1, 'start', 700) : '') +
      words(spec.panels.length > 1 ? 26 : 6, baseline, panel.title, size, 'start', 600);
    const art = headingArt + (part.printed ?? part.parts).map(paper).join('');
    return { width: Math.max(part.width, textWidth(panel.title, size + 1) + 56), height: part.height, smallest: part.smallest, art,
      description: part.description, screenArt: trace => panelScreen(part, i, headingArt, trace), title: panel.title };
  });
  const descriptions = spec.panels.map((p, i) =>
    panels[i].description ?? (p.kind === 'stack'
      ? [
        p.input,
        ...p.layers.map((l) => l.label),
        p.output,
        ...(p.skips ?? []).map((s) => s.from + ' → ' + s.to),
        ...(p.repeat ? ['×' + p.repeat.count] : []),
        ...(p.detail ? [p.detail.title, ...p.detail.rows.flat()] : []),
      ].join(' · ')
      : [p.input, p.router ?? 'Router', ...p.experts.map((e) => e.label + ' (' + e.role + ')'), p.output].join(
        ' · ',
      )
  ));
  const smallest = Math.min(...panels.map(p => p.smallest));
  const authorIssue = sequenceIssue(spec.panels) ?? flowIssue(flows, legend) ?? laid.find(p => p?.repeated)?.repeated;
  const interactive = explore && spec.panels.some(p =>
    !isSequence(p) || p.layers.some(l => l.note) || p.detail || spec.panels.some(q => alternative(p, q)));
  return { title, panels, interactive, descriptions, smallest, authorIssue, flows: flows.some(Boolean), steps, caption,
    legend: Object.entries(legend ?? {}).filter(([key]) => carried(flows, key)).map(([key, meaning]) => legendEntry(key, meaning)) };
}

const carried = (flows, key) => flows.some(f => f?.states.has(key) || f?.tones.has(key));
function flowIssue(flows, legend = {}) {
  const i = flows.findIndex(f => f?.plain);
  if (i >= 0) return `Panel ${i + 1} only names its steps. Draw what they work on: a real input as tokens or text, the vector or matrix that changes, the formula, the choice that is made. A bare sequence is a sentence.`;
  const drawn = [...new Set(flows.flatMap(f => f ? [...f.states] : []))].filter(state => state !== '0');
  const idle = flows.some(Boolean) && Object.keys(legend).find(key => !carried(flows, key));
  if (idle) return `The legend explains ${idle}, which nothing in the figure carries. Drop the entry, or draw what it names.`;
  if (!drawn.some(state => state in legend) && drawn.length > 1) return `The cells carry ${drawn.length} states (${drawn.join(', ')}). Say what they mean: "legend":{"${drawn[0]}":"…","${drawn[1]}":"…"}.`;
}

/** An independent vector image for a presentation. No notes, actions or screen hit targets. */
export function architectureSlide(source, w, h) {
  check(Number.isFinite(w) && w > 0 && Number.isFinite(h) && h > 0, 'Expected a slide box.');
  // A flow is laid out for several widths. The one that fills the slide's box with the largest type wins.
  let best, layout;
  const lay = (room, lie, least) => {
    const next = prepare(source, false, Infinity, true, room, lie), other = compose(next.panels, 0, next.smallest, { w, h }, 6, next.legend);
    if (!layout || other.scale > layout.scale * least) [best, layout] = [next, other];
  };
  lay(1600);
  if (best.flows) for (const room of [1200, 900, 680, 520, 400, 300]) lay(room, false, 1.02);
  // A tall stack leaves a wide slide empty. It lies down when that makes small words clearly larger.
  if (best.flows && layout.minFontPt < 12) for (const room of [1600, 1200, 900, 680]) lay(room, true, 1.15);
  const { title, panels, descriptions, steps = [], caption = '' } = best;
  // What a page writes under the figure goes to the speaker's notes.
  const under = [...steps.map((s, i) => `${i + 1}. ${s}`), caption.trim()].filter(Boolean).map(s => plainText(s.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')));
  const outline = [...panels.map((p, i) => p.title + ' — ' + descriptions[i]), ...under].join('\n');
  return {
    title, outline, width: layout.w, height: layout.h, minFontPt: layout.minFontPt,
    svg: svg(layout.w, layout.h, layout.art, title + '. ' + descriptions.join('; ')),
  };
}

// The widths a flow is laid out for on screen: a page, a pane beside another, a phone's column.
const SCREEN = 900, PANE = 560, PHONE = 330;

export function architectureFigure(source, forScreen = false, widthMm, targetPt = 6) {
  check(Number.isFinite(targetPt) && targetPt >= 5 && targetPt <= 12, 'Use a figure type target of 5 to 12 pt.');
  const limit = (widthMm ?? 178) * 72 / 25.4 * 12 / targetPt;
  const { title, panels, interactive, descriptions, smallest, authorIssue, flows, legend, steps, caption } = prepare(source, forScreen, limit, false, Math.min(limit * SMALLEST / 12, SCREEN));
  const mm = widthMm ?? (panels.length === 1 && panels[0].width <= smallest * 40 ? 85 : 178);
  check(Number.isFinite(mm) && mm >= 60 && mm <= 210, 'Use a paper width of 60 to 210 mm.');
  let plate = compose(panels, mm, smallest, undefined, targetPt, legend);
  // Panels of flows may stand side by side when each is laid out for its share of the page.
  if (flows && panels.length > 1) for (let share = 2; share <= Math.min(4, panels.length); share++) {
    const next = compose(prepare(source, false, limit, false, limit * SMALLEST / 12 / share - 16).panels, mm, smallest, undefined, targetPt, legend);
    if (next.penalty < plate.penalty) plate = next;
  }
  const { w, h, art, minFontPt } = plate;
  const onScreen = (p, i) => svg(p.width, p.height, !forScreen ? p.art : typeof p.screenArt === 'function' ? p.screenArt(interactive) : p.screenArt, p.title + '. ' + descriptions[i],
    interactive ? ` data-arch-panel="${escape(p.title)}"` : '');
  const layout = (panels) => ({ width: Math.max(...panels.map(p => p.width)), panels: panels.map(onScreen) }), layouts = [layout(panels)];
  if (forScreen && flows) for (const room of [PANE, PHONE]) {
    const last = layouts.at(-1).width, next = last > room + 50 && layout(prepare(source, true, limit, false, room).panels);
    if (next && next.width < last * .9) layouts.push(next);
  }
  // Panels of one make that follow each other, where others stand beside them: a page keeps them in one row.
  const runs = [];
  panels.forEach((p, i) => { if (p.make && p.make === panels[i - 1]?.make) runs.at(-1)[1] = i + 1; else runs.push([i, i + 1]); });
  return {
    title, interactive, authorIssue, widthMm: mm, heightMm: mm * h / w, minFontPt,
    svg: svg(w, h, art, title + '. ' + descriptions.join('; '), '', mm),
    panels: layouts[0].panels, ...(forScreen && flows && { layouts, runs: runs.length > 1 ? runs.filter(([from, to]) => to - from > 1) : [] }),
    ...(legend.length && { legend: legend.map(e => `<svg xmlns="http://www.w3.org/2000/svg" data-at="legend.${e.state}" width="${Math.ceil(e.width)}" height="${e.height}" viewBox="0 0 ${Math.ceil(e.width)} ${e.height}" font-family="${font}">${e.art(0, 0)}</svg>`) }),
    ...(steps && { steps }), ...(caption && { caption: caption.trim() }),
  };
}
