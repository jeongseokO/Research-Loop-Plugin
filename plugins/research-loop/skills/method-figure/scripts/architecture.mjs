// A data-only paper figure. Source order follows the signal from input to output.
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
function component(index, name, svg, kind = '', note) {
  return { svg, attrs: `data-arch-node="${index}" data-label="${escape(name)}"` +
    (kind ? ` data-kind="${kind}"` : '') + (note == null ? '' : ` data-note="${escape(label(note, 240))}"`) };
}
const edge = (from, to, svg) => ({ svg, attrs: `data-arch-from="${from}" data-arch-to="${to}"` });
const inset = (owner, svg) => ({ svg, attrs: `data-arch-inset="${owner}"` });
const paper = (part) => typeof part === 'string' ? part : part.svg;
const screen = (part) => typeof part === 'string' ? part : `<g ${part.attrs}>${part.screen ?? part.svg}</g>`;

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

function stack(panel, maxWidth, compact) {
  const layers = list(panel.layers, 1, 12);
  const ids = layers.map((layer) => layer.id);
  check(
    ids.every((id) => typeof id === 'string' && /^[a-z][a-z0-9_-]{0,23}$/.test(id) && id !== 'input') &&
      new Set(ids).size === ids.length,
    'Use distinct layer IDs.',
  );
  for (const layer of layers) {
    label(layer.label);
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
  const w = blockWidth([panel.input, panel.output, ...layers.filter((l) => l.kind !== 'add').map((l) => l.label)], size);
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
    marks.push(words(left + 6, y(b) + (compact ? 4 : -7), '×' + r.count, small, 'start', 600, muted));
  }
  const inputY = bottom, outputY = top;
  nodes.push(component(0, panel.input, pill(x, inputY, w, panel.input, undefined, size)),
    component(layers.length + 1, panel.output, pill(x, outputY, w, panel.output, undefined, size)));
  for (const [i, layer] of layers.entries()) {
    const cy = y(i), isAdd = layer.kind === 'add', radius = isAdd ? 10 : 13;
    links.push(edge(i, i + 1, up(x, i ? y(i - 1) - (layers[i - 1].kind === 'add' ? 10 : 13) : inputY - 13, cy + radius)));
    const shape = isAdd ? join(x, cy, '+', compact ? small : 14) : pill(x, cy, w, layer.label, layer.kind === 'norm' ? neutral : blue, size);
    nodes.push(component(i + 1, layer.label, shape, layer.kind, layer.note));
  }
  links.push(edge(layers.length, layers.length + 1, up(x, y(layers.length - 1) - (layers.at(-1).kind === 'add' ? 10 : 13), outputY + 13)));
  for (const [i, [a, b]] of skips.entries()) {
    const take = (a < 0 ? inputY : y(a)) - (a < 0 || layers[a].kind !== 'add' ? 13 : 10) - 7;
    const lane = rail + i * 12, to = y(b);
    links.push(edge(a + 1, b + 1, stroke(`M${x} ${take} H${lane} V${to} H${x - 14}`) +
      `<circle cx="${x}" cy="${take}" r="2.2" fill="${line}"/><path d="M${x - 16} ${to - 3.4} L${x - 10} ${to} L${
        x - 16
      } ${to + 3.4}Z" fill="${line}"/>`));
  }
  let height = bottom + 21;
  if (detail) {
    const { at, caption, rows, cell, dw, dh } = detail;
    const dx = below ? Math.max(6, (body + 24 - dw) / 2) : right + 32;
    const dy = below ? height + 20 : Math.max(32, Math.min(y(at) - dh / 2, height - dh - 12));
    const rowY = (j) => dy + dh - 23 - j * 41,
      colX = (j, k) => dx + dw / 2 + (k - (rows[j].length - 1) / 2) * (cell + 9);
    marks.push(inset(at + 1, box(dx, dy, dw, dh, '#fbfcfc', '#81949d', 5, 'stroke-dasharray="3 3"') +
      words(dx + 12, dy + (compact ? 21 : 18), caption, small, 'start', 600)));
    links.push(inset(at + 1, stroke(
      below ? `M${right} ${y(at)} H${right + 21} V${dy - 12} H${dx + dw / 2} V${dy}`
        : `M${right} ${y(at)} L${dx} ${Math.max(dy + 8, Math.min(y(at), dy + dh - 8))}`,
      'stroke-dasharray="2 3"',
    )));
    const detailIndex = (row, col) => layers.length + 2 + 3 * row + col;
    rows.forEach((row, j) =>
      row.forEach((s, k) => {
        const cx = colX(j, k), cy = rowY(j);
        nodes.push(component(detailIndex(j, k), s, pill(cx, cy, cell, s, 'white', small)));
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
  const nodes = [component(0, panel.input, pill(mid, inputY, ew, panel.input)),
    component(1, router, pill(mid, routerY, rw, router + ' · k=' + active, sand)),
    component(sum, 'Σ', join(mid, mergeY, 'Σ')), component(sum + 1, panel.output, pill(mid, outputY, ew, panel.output))];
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
    nodes.push(component(i + 2, e.label, shape, e.role, e.note));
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
  const parts = [words(left + n * cell / 2, 42, panel.input, 13, 'middle', 600), words(center, 42, panel.output, 13, 'middle', 600),
    words(center, 65, rule, 12, 'middle', 400, muted)];
  columns.forEach((c, j) => {
    const x = left + j * cell;
    const matches = rows.filter(row => row.chosen.includes(c))
      .map(row => row.name + ' = ' + row.values[j]).join(', ');
    parts.push(component(j, panel.input + ' ' + c,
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
    parts.push({ ...component(index, panel.output + ' ' + row.name, art(paper), 'selection', row.description), screen: art(screen) });
  });
  const description = rows.map(r => r.name + ': ' + r.values.join(', ') + ' → ' + r.members).join(' · ');
  return { width: right + width + 5, height: 78 + rows.length * 30, smallest: 12, parts,
    description: [panel.input, columns.join(', '), rule, panel.output, description].join(' · ') };
}

// At most six panels: try each possible break between neighbours. A shared scale
// keeps the same symbol and line weight in every panel, including the last row.
function compose(panels, mm, smallest, frame, targetPt = 6) {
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
    const w = Math.max(...rows.map(r => r.w));
    const h = rows.reduce((total, row) => total + row.h + gap, -gap);
    // A projector has a fixed height too. Maximise the smallest type in the
    // actual slide slot, without distorting a single panel or changing order.
    if (frame) {
      const scale = Math.min(frame.w / w, frame.h / h);
      if (!best || scale > best.scale) best = { rows, w, h, scale, small: smallest * scale * .75 };
      continue;
    }
    // Prefer readable labels at the selected final size, keeping panels in source order.
    const small = smallest * points / w;
    const penalty = Math.max(0, targetPt - small) * 100 + Math.max(0, mm * h / w - 235) / 8
      + Math.abs(targetPt + 1 - 13 * points / w) + rows.length / 2;
    if (!best || penalty < best.penalty) best = { rows, w, h, penalty, small };
  }
  const { w, h, rows } = best;
  let y = 0, art = '';
  for (const row of rows) {
    let x = (w - row.w) / 2;
    for (const panel of row.panels) {
      art += `<g transform="translate(${x},${y})">${panel.art}</g>`;
      x += panel.width + gap;
    }
    y += row.h + gap;
  }
  return { w, h, art, minFontPt: best.small };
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
  if (i >= 0) return `Panel ${i + 1} is a list of steps. Use prose or a table for a sequence. To show a mechanism, draw the verified split, merge, repetition or selection. For dependent stages use one explainer with a named handoff. Never invent links or counts.`;
}

function prepare(source, forScreen, limit, compact = false) {
  check(typeof source === 'string' && source.length <= 24000, 'Figure source exceeds 24,000 characters.');
  const spec = JSON.parse(source);
  check(spec && spec.version === 1, 'Expected architecture version 1.');
  const explore = forScreen && spec.interactive !== false;
  const title = label(spec.title, 64),
    panels = list(spec.panels, 1, 6).map((panel, i) => {
      label(panel.title, 40);
      label(panel.input);
      label(panel.output);
      check(panel.kind === 'stack' || panel.kind === 'routing' || panel.kind === 'selection', 'Unknown panel kind.');
      const part = panel.kind === 'stack' ? stack(panel, limit, compact)
        : panel.kind === 'selection' ? selection(panel) : routing(panel, limit);
      const heading = String.fromCharCode(97 + i);
      const large = compact && panel.kind === 'stack', size = large ? 19 : 14, baseline = large ? 20 : 16;
      const headingArt = (spec.panels.length > 1 ? words(6, baseline, heading, size + 1, 'start', 700) : '') +
        words(spec.panels.length > 1 ? 26 : 6, baseline, panel.title, size, 'start', 600);
      const art = headingArt + (part.printed ?? part.parts).map(paper).join('');
      return { width: Math.max(part.width, textWidth(panel.title, size + 1) + 56), height: part.height, smallest: part.smallest, art,
        description: part.description, screenArt: explore ? headingArt + part.parts.map(screen).join('') : art, title: panel.title };
    });
  const descriptions = spec.panels.map((p, i) =>
    p.kind === 'selection' ? panels[i].description : p.kind === 'stack'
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
  );
  const smallest = Math.min(...panels.map(p => p.smallest));
  const authorIssue = sequenceIssue(spec.panels);
  const interactive = explore && spec.panels.some(p =>
    !isSequence(p) || p.layers.some(l => l.note) || p.detail || spec.panels.some(q => alternative(p, q)));
  return { title, panels, interactive, descriptions, smallest, authorIssue };
}

/** An independent vector image for a presentation. No notes, actions or screen hit targets. */
export function architectureSlide(source, w, h) {
  check(Number.isFinite(w) && w > 0 && Number.isFinite(h) && h > 0, 'Expected a slide box.');
  const { title, panels, descriptions, smallest } = prepare(source, false, Infinity, true);
  const layout = compose(panels, 0, smallest, { w, h });
  const outline = panels.map((p, i) => p.title + ' — ' + descriptions[i]).join('\n');
  return {
    title, outline, width: layout.w, height: layout.h, minFontPt: layout.minFontPt,
    svg: svg(layout.w, layout.h, layout.art, title + '. ' + descriptions.join('; ')),
  };
}

export function architectureFigure(source, forScreen = false, widthMm, targetPt = 6) {
  check(Number.isFinite(targetPt) && targetPt >= 5 && targetPt <= 12, 'Use a figure type target of 5 to 12 pt.');
  const limit = (widthMm ?? 178) * 72 / 25.4 * 12 / targetPt;
  const { title, panels, interactive, descriptions, smallest, authorIssue } = prepare(source, forScreen, limit);
  const mm = widthMm ?? (panels.length === 1 && panels[0].width <= 480 ? 85 : 178);
  check(Number.isFinite(mm) && mm >= 60 && mm <= 210, 'Use a paper width of 60 to 210 mm.');
  const { w, h, art, minFontPt } = compose(panels, mm, smallest, undefined, targetPt);
  return {
    title, interactive, authorIssue, widthMm: mm, heightMm: mm * h / w, minFontPt,
    svg: svg(w, h, art, title + '. ' + descriptions.join('; '), '', mm),
    panels: panels.map((p, i) => svg(p.width, p.height, interactive ? p.screenArt : p.art, p.title + '. ' + descriptions[i],
      interactive ? ` data-arch-panel="${escape(p.title)}"` : '')),
  };
}
