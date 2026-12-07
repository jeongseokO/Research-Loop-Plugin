// A data-only paper figure. Source order follows the signal from input to output.
const ink = '#25323b', line = '#4c5a63', muted = '#526571';
const blue = '#e3eff6', green = '#dfefe7', sand = '#f7edda', neutral = '#f0f3f4';
const font = 'IBM Plex Sans KR,Arial,Apple SD Gothic Neo,sans-serif';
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
const box = (x, y, w, h, fill = '#fff', stroke = line, r = 4, extra = '') =>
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
    [...value].reduce((w, c) => w + (/[^\u0000-\u02ff]/u.test(c) ? 1.04 : /[MW@%]/.test(c) ? .95 : .65), 0) * size,
  );
const headUp = (x, y) => `<path d="M${x - 3.4} ${y + 6} L${x} ${y} L${x + 3.4} ${y + 6}Z" fill="${line}"/>`;
const up = (x, bottom, top) => stroke(`M${x} ${bottom} V${top + 4}`) + headUp(x, top);
const pill = (x, y, w, text, fill = '#fff', size = 13) =>
  box(x - w / 2, y - 13, w, 26, fill) + words(x, y + 4.4, text, size);
const join = (x, y, symbol) =>
  `<circle cx="${x}" cy="${y}" r="10" fill="white" stroke="${line}" stroke-width="1.25"/>` +
  words(x, y + 4.5, symbol, 14);
const blockWidth = (labels) => Math.max(106, ...labels.map((value) => textWidth(value) + 24));

// Both views use the same drawing order and geometry. Only the screen carries hit targets.
function component(index, name, svg, kind = '', note) {
  return { svg, attrs: `data-arch-node="${index}" data-label="${escape(name)}"` +
    (kind ? ` data-kind="${kind}"` : '') + (note == null ? '' : ` data-note="${escape(label(note, 240))}"`) };
}
const edge = (from, to, svg) => ({ svg, attrs: `data-arch-from="${from}" data-arch-to="${to}"` });
const inset = (owner, svg) => ({ svg, attrs: `data-arch-inset="${owner}"` });
const paper = (part) => typeof part === 'string' ? part : part.svg;
const screen = (part) => typeof part === 'string' ? part : `<g ${part.attrs}>${part.svg}</g>`;

function stack(panel) {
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
  const w = blockWidth([panel.input, panel.output, ...layers.filter((l) => l.kind !== 'add').map((l) => l.label)]);
  const x = 38 + skips.length * 12 + w / 2, step = 60, y = (i) => 102 + (layers.length - 1 - i) * step;
  const top = 46, bottom = y(-1), right = x + w / 2;
  const marks = [], links = [], nodes = [];
  let width = Math.max(right + 30, textWidth(panel.title, 16) + 36);
  if (panel.repeat) {
    const r = panel.repeat, a = ref(r.from), b = ref(r.to);
    check(
      a <= b && Number.isSafeInteger(r.count) && r.count > 0 && r.count <= 4096,
      'Use the verified repeat range and count.',
    );
    const left = 13, rw = right + 14 - left;
    marks.push(box(left, y(b) - 30, rw, y(a) - y(b) + 60, '#eff4f6', '#acbac2', 7));
    // The count sits in the left margin of the repeated block, clear of the signal.
    marks.push(words(left + 6, y(b) - 15, '×' + r.count, 10, 'start', 600, muted));
  }
  const inputY = bottom, outputY = top;
  nodes.push(component(0, panel.input, pill(x, inputY, w, panel.input)),
    component(layers.length + 1, panel.output, pill(x, outputY, w, panel.output)));
  for (const [i, layer] of layers.entries()) {
    const cy = y(i), isAdd = layer.kind === 'add', radius = isAdd ? 10 : 13;
    links.push(edge(i, i + 1, up(x, i ? y(i - 1) - (layers[i - 1].kind === 'add' ? 10 : 13) : inputY - 13, cy + radius)));
    const shape = isAdd ? join(x, cy, '+') : pill(x, cy, w, layer.label, layer.kind === 'norm' ? neutral : blue);
    nodes.push(component(i + 1, layer.label, shape, layer.kind, layer.note));
  }
  links.push(edge(layers.length, layers.length + 1, up(x, y(layers.length - 1) - (layers.at(-1).kind === 'add' ? 10 : 13), outputY + 13)));
  for (const [i, [a, b]] of skips.entries()) {
    const take = (a < 0 ? inputY : y(a)) - (a < 0 || layers[a].kind !== 'add' ? 13 : 10) - 7;
    const lane = 26 + i * 12, to = y(b);
    links.push(edge(a + 1, b + 1, stroke(`M${x} ${take} H${lane} V${to} H${x - 14}`) +
      `<circle cx="${x}" cy="${take}" r="2.2" fill="${line}"/><path d="M${x - 16} ${to - 3.4} L${x - 10} ${to} L${
        x - 16
      } ${to + 3.4}Z" fill="${line}"/>`));
  }
  let height = bottom + 34;
  if (panel.detail) {
    const d = panel.detail, at = ref(d.of), caption = label(d.title);
    check(layers[at].kind !== 'add', 'Expand a named module.');
    const rows = list(d.rows, 1, 6).map((row) => list(row, 1, 3).map((s) => label(s, 20)));
    const cell = Math.max(64, ...rows.flat().map((s) => textWidth(s, 11) + 18)),
      cols = Math.max(...rows.map((r) => r.length));
    const dw = Math.max(cols * cell + (cols - 1) * 9 + 20, textWidth(caption, 12) + 28),
      dh = 30 + rows.length * 41;
    const dx = right + 44, dy = Math.max(32, Math.min(y(at) - dh / 2, height - dh - 12));
    const rowY = (j) => dy + dh - 23 - j * 41,
      colX = (j, k) => dx + dw / 2 + (k - (rows[j].length - 1) / 2) * (cell + 9);
    marks.push(inset(at + 1, box(dx, dy, dw, dh, '#fbfcfc', '#81949d', 5, 'stroke-dasharray="3 3"') +
      words(dx + 12, dy + 18, caption, 12, 'start', 600)));
    links.push(inset(at + 1, stroke(
      `M${right} ${y(at)} L${dx} ${Math.max(dy + 8, Math.min(y(at), dy + dh - 8))}`,
      'stroke-dasharray="2 3"',
    )));
    const detailIndex = (row, col) => layers.length + 2 + 3 * row + col;
    rows.forEach((row, j) =>
      row.forEach((s, k) => {
        const cx = colX(j, k), cy = rowY(j);
        nodes.push(component(detailIndex(j, k), s, pill(cx, cy, cell, s, 'white', 11)));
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
    width = Math.max(width, dx + dw + 16);
    height = Math.max(height, dy + dh + 14);
  }
  return { width, height, parts: [...marks, ...links, ...nodes] };
}

function routing(panel) {
  const experts = list(panel.experts, 2, 8);
  for (const e of experts) {
    label(e.label, 18);
    check(['active', 'inactive', 'shared'].includes(e.role), 'Experts need active, inactive or shared roles.');
  }
  const router = label(panel.router ?? 'Router'), active = experts.filter((e) => e.role === 'active').length;
  check(active > 0, 'Show at least one routed selection.');
  const cell = Math.max(57, ...experts.map((e) => textWidth(e.label, 12) + 15)), gap = 12;
  const width = Math.max(
      210,
      experts.length * (cell + gap) - gap + 38,
      textWidth(panel.title, 16) + 36,
      blockWidth([panel.input, panel.output, router + ' · k=' + active]) + 38,
    ),
    height = 280;
  const mid = width / 2, inputY = 248, routerY = 189, expertY = 125, mergeY = 73, outputY = 36;
  const ew = blockWidth([panel.input, panel.output]), rw = blockWidth([router + ' · k=' + active]);
  const sum = experts.length + 2;
  const lines = [edge(0, 1, up(mid, inputY - 13, routerY + 13)), edge(sum, sum + 1, up(mid, mergeY - 10, outputY + 13))];
  const nodes = [component(0, panel.input, pill(mid, inputY, ew, panel.input)),
    component(1, router, pill(mid, routerY, rw, router + ' · k=' + active, sand)),
    component(sum, 'Σ', join(mid, mergeY, 'Σ')), component(sum + 1, panel.output, pill(mid, outputY, ew, panel.output))];
  // Only token paths that run are solid; unselected experts have no token path.
  experts.forEach((e, i) => {
    const x = mid + (i - (experts.length - 1) / 2) * (cell + gap), shared = e.role === 'shared';
    nodes.push(component(i + 2, e.label, pill(x, expertY, cell, e.label, shared ? green : e.role === 'active' ? blue : neutral, 12), e.role, e.note));
    if (e.role === 'inactive') return;
    let branch;
    if (shared) {
      const lane = x <= mid ? 8 : width - 8;
      branch = stroke(`M${mid} ${inputY - 22} H${lane} V${expertY + 24} H${x} V${expertY + 18}`) +
        `<circle cx="${mid}" cy="${inputY - 22}" r="2.2" fill="${line}"/>`;
    } else {
      branch = stroke(`M${mid} ${routerY - 13} L${x} ${expertY + 24} V${expertY + 18}`);
    }
    lines.push(edge(shared ? 0 : 1, i + 2, branch + headUp(x, expertY + 13)),
      edge(i + 2, sum, stroke(`M${x} ${expertY - 13} L${mid} ${mergeY + 18} V${mergeY + 14}`) + headUp(mid, mergeY + 10)));
  });
  return { width, height, parts: [...lines, ...nodes] };
}

export function architectureFigure(source, forScreen = false) {
  check(typeof source === 'string' && source.length <= 24000, 'Figure source exceeds 24,000 characters.');
  const spec = JSON.parse(source);
  check(spec && spec.version === 1, 'Expected architecture version 1.');
  const interactive = forScreen && spec.interactive !== false;
  const title = label(spec.title, 64),
    panels = list(spec.panels, 1, 6).map((panel, i) => {
      label(panel.title, 40);
      label(panel.input);
      label(panel.output);
      check(panel.kind === 'stack' || panel.kind === 'routing', 'Unknown panel kind.');
      const part = panel.kind === 'stack' ? stack(panel) : routing(panel);
      const heading = String.fromCharCode(97 + i);
      const headingArt = words(12, 16, '(' + heading + ')', 13, 'start', 600, muted) +
        words(39, 16, panel.title, 15, 'start', 600);
      const art = headingArt + part.parts.map(paper).join('');
      return { width: Math.max(part.width, textWidth(panel.title, 15) + 56), height: part.height, art,
        screenArt: interactive ? headingArt + part.parts.map(screen).join('') : art, title: panel.title };
    });
  function svg(w, h, art, alt, attrs = '') {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"${attrs} role="img" aria-label="${
      escape(alt)
    }" font-family="${font}"><title>${
      escape(alt)
    }</title><rect width="100%" height="100%" fill="white"/>${art}</svg>`;
  }
  const descriptions = spec.panels.map((p) =>
    p.kind === 'stack'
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
  let x = 0;
  const art = panels.map((p) => {
    const g = `<g transform="translate(${x},0)">${p.art}</g>`;
    x += p.width + 16;
    return g;
  }).join('');
  return {
    title, interactive,
    svg: svg(x - 16, Math.max(...panels.map((p) => p.height)), art, title + '. ' + descriptions.join('; ')),
    panels: panels.map((p, i) => svg(p.width, p.height, p.screenArt, p.title + '. ' + descriptions[i],
      interactive ? ` data-arch-panel="${escape(p.title)}"` : '')),
  };
}
