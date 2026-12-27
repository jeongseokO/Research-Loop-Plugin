// A method figure written as nested lists: a row runs left to right, `up` runs from the input below to the output
// above. The lists hold what a paper draws: tokens, vectors, matrices, example texts, formulas and modules.
// Sizes are worked out from the inside outwards, so nothing overlaps, and parts that belong together stand in line.
import { INK, MUTED, escape, number, plainText, setText, textSvg, unset } from './flow-text.mjs';
import { route } from './flow-route.mjs';

const WIRE = '#2a333b';
/** Fill, outline and the faint ground of a frame. */
export const TONES = {
  blue: ['#dbe8fa', '#4a78b5', '#f2f7fd'], green: ['#d7ebd6', '#4f8f56', '#f1f8f0'], yellow: ['#fff0c7', '#bd9223', '#fffaec'], orange: ['#fde2cb', '#c97a35', '#fef6ee'],
  red: ['#f8d5d1', '#b4524b', '#fdf3f1'], purple: ['#e5dbf1', '#7f62a5', '#f7f3fb'], gray: ['#eef0f2', '#76828c', '#f6f8fa'], white: ['#ffffff', '#3b4650', '#ffffff'],
};
/** What a cell of each state is filled with. */
export const STATES = { 0: '#ffffff', 1: '#a9c8ee', 2: '#f6b26b', 3: '#a8d3a0', 4: '#c3addb', 5: '#e8948d', '-': '#ffffff' };
/** The smallest type a flow sets, scripts of formulas aside. */
export const SMALLEST = 11;

const ICONS = {
  person: '<circle cx="16" cy="9.5" r="5.5"/><path d="M5 28c0-7 4.5-10.5 11-10.5S27 21 27 28Z"/>',
  model: '<path d="M7 10 16 5M7 10l9 6M7 10l9 17M7 22 16 5M7 22l9-6M7 22l9 5M16 5l9 5M16 5l9 17M16 16l9-6M16 16l9 6M16 27l9-17M16 27l9-5" fill="none" stroke-width=".8"/>' +
    [[7, 10], [7, 22], [16, 5], [16, 16], [16, 27], [25, 10], [25, 22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.7"/>`).join(''),
  search: '<circle cx="14" cy="13" r="8.5" fill="#fff"/><path d="m20.5 19.500 7 8" fill="none" stroke-width="3" stroke-linecap="round"/>',
  image: '<rect x="3" y="6" width="26" height="20" rx="2"/><circle cx="10.500" cy="13" r="2.400" fill="#fff"/><path d="m4 25 8-8 5 5 4-4 7 7" fill="none"/>',
  frozen: '<path d="M16 3v26M4.700 9.500l22.600 13M27.300 9.500l-22.600 13M12.500 5.500 16 9l3.500-3.500M12.500 26.500 16 23l3.500 3.500M5 14.300l4.800-1.300L8.500 8.200M27 17.700l-4.800 1.300 1.300 4.800M27 14.300 22.200 13l1.300-4.800M5 17.700 9.800 19l-1.300 4.800" fill="none" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/>',
  trained: '<path d="M16 3c1 5.500 8 8 8 16a8 8 0 0 1-16 0c0-3.500 1.700-5 2.800-7.200 1.200 1.600 1.900 2.400 2.800 2.700C13.800 11 14 7.500 16 3Z"/>',
  tool: '<path d="M27 8.500a7 7 0 0 1-9.300 6.600L8.500 26.600a2.900 2.900 0 0 1-4.100-4.100l11.500-9.200A7 7 0 0 1 24 4l-3.700 3.900.5 3.300 3.300.5Z"/>',
  check: '<path d="m6 17 7 8L26 7" fill="none" stroke="#3f8a48" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>',
  cross: '<path d="m8 8 16 16M24 8 8 24" fill="none" stroke="#b4413a" stroke-width="3.400" stroke-linecap="round"/>',
};

// ------------------------------------------------------------------ what a writer sends
const COMMON = ['id', 'name', 'sub', 'tone', 'idle', 'note', 'step'];
const TAKES = {
  box: ['row', 'up', 'col', 'dash', 'repeat'], op: ['skip'], tokens: ['states'], cells: ['vertical'], grid: ['states', 'rows', 'cols'], text: ['title', 'width', 'mark', 'mono', 'repeat'],
  store: [], docs: [], icon: [], bars: [], row: ['dash', 'repeat'], up: ['dash', 'repeat'], col: ['dash', 'repeat'],
};
/** The tone a part has when its writer names none. */
const PLAIN = { box: 'gray', store: 'gray', icon: 'gray', text: 'white', op: 'white', bars: 'blue' };
const LISTS = ['row', 'up', 'col'], SHAPES = Object.keys(TAKES).filter((k) => !LISTS.includes(k));
const ARROW = /^(<->|-->|->|=>|--|[→⇢⇒↔—↑↓←])\s*([^]*)$/, SIGN = { '<->': '↔', '-->': '⇢', '->': '→', '=>': '⇒', '--': '—', '↑': '→', '↓': '→' };
/** An entry that is an arrow: the sign it draws, how the source writes it, and its words. */
export function arrowOf(entry) {
  const found = typeof entry === 'string' && ARROW.exec(entry.trim());
  return found ? { sign: SIGN[found[1]] ?? found[1], written: found[1], words: found[2] } : undefined;
}
const fail = (at, message) => { throw new Error(`${at}: ${message}`); };
function words(value, at, max) {
  if (typeof value !== 'string' || !value.trim() || [...value].length > max || /[^\P{Cc}\n]/u.test(value)) fail(at, `Write 1 to ${max} characters.`);
  const odd = unset(value);
  if (odd) fail(at, unknown(odd));
  return value.trim();
}
/** What a writer reads about a command that would otherwise stand in the figure as a word. */
export const unknown = (name) => `A figure cannot set \\${name}. Write the sign itself, or words as \\text{…}.`;
const only = (value, at, field, choices) => { if (value !== undefined && !choices.includes(value)) fail(at, `${field} is one of ${choices.join(', ')}.`); return value; };

/** The number of the sentence that explains a part or a link. */
function numbered({ step }, at, all) {
  if (step === undefined) return;
  if (!Number.isInteger(step) || !all.steps?.[step - 1]) fail(at, `step ${step} needs its sentence in the figure's steps.`);
  all.stepped.add(step);
}

/** Reads one entry of a list. `all.parts` numbers the drawn parts in source order, so every drawing of a panel shares its numbers. */
function read(spec, at, all, depth = 0) {
  if (typeof spec === 'string') {
    if (/^(…|\.{3}|⋯|⋮)$/.test(spec.trim())) return { kind: 'dots', spec: {}, at, kids: [], joins: [] };
    return part({ kind: 'words', spec: {}, at, text: words(spec, at, 80), label: plainText(spec), kids: [], joins: [] }, all);
  }
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) fail(at, 'Expected a text, an arrow or an object.');
  const shapes = SHAPES.filter((k) => spec[k] !== undefined), lists = LISTS.filter((k) => spec[k] !== undefined), kind = shapes[0] ?? lists[0];
  if (lists.length > 1) fail(at, 'Use one of row, col or up.');
  if (!kind) fail(at, `Give it one of ${SHAPES.join(', ')}, or a list: row, up, col.`);
  const known = [kind, ...TAKES[kind], ...COMMON], odd = Object.keys(spec).find((k) => !known.includes(k));
  if (odd) fail(at, `"${odd}" is not a field of ${kind}. It takes ${known.join(', ')}.`);
  only(spec.tone, at, 'tone', Object.keys(TONES));
  only(spec.mark, at, 'mark', Object.keys(TONES));
  for (const [field, max] of [['name', 80], ['sub', 90], ['repeat', 14], ['note', 240], ['title', 60]]) if (spec[field] !== undefined) words(spec[field], at + '.' + field, max);
  numbered(spec, at, all);
  const el = { kind, spec, at, kids: [], joins: [] };
  if (!spec.idle) all.tones.add(spec.tone ?? PLAIN[kind]);
  if (spec.id !== undefined) {
    if (typeof spec.id !== 'string' || !/^[\w-]{1,24}$/.test(spec.id)) fail(at, 'id takes 1 to 24 letters, digits, - or _.');
    if (all.ids.has(spec.id)) fail(at, `The id "${spec.id}" is taken.`);
    all.ids.set(spec.id, el);
  }
  if (lists.length) {
    if (depth > 5) fail(at, 'Nest at most six lists.');
    el.dir = lists[0];
    el.framed = kind === 'box' || Boolean(spec.dash || spec.tone);
    if (spec.box) el.label = plainText(words(spec.box, at + '.box', 60));
    if (!Array.isArray(spec[el.dir]) || !spec[el.dir].length || spec[el.dir].length > 32) fail(at, `${el.dir} holds 1 to 32 entries.`);
    let arrow;
    spec[el.dir].forEach((item, i, items) => {
      const here = `${at}.${el.dir}[${i}]`, found = arrowOf(item);
      if (found) {
        if (!el.kids.length || i === items.length - 1) fail(here, 'An arrow stands between two parts.');
        if (arrow) fail(here, 'Two arrows follow each other. Put a part between them.');
        arrow = { at: here, sign: found.sign, text: found.words && words(found.words, here, 60) };
        return;
      }
      el.kids.push(read(item, here, all, depth + 1));
      if (arrow) el.joins.push({ ...arrow, from: el.kids.length - 2, to: el.kids.length - 1 });
      arrow = undefined;
      const skip = el.kids.at(-1).spec.skip;
      if (skip !== undefined && !(Number.isInteger(skip) && skip > 0 && skip < el.kids.length)) fail(here, 'skip counts the parts before it that the residual passes.');
    });
    return el;
  }
  const value = spec[kind], here = at + '.' + kind;
  if (kind === 'tokens') {
    if (!Array.isArray(value) || !value.length || value.length > 24) fail(here, 'tokens is a list of 1 to 24 short words.');
    value.forEach((t, i) => words(t, `${here}[${i}]`, 24));
    if (spec.states !== undefined && String(spec.states).length !== value.length) fail(at, `states needs one digit per token: ${value.length}, not ${String(spec.states).length}.`);
    el.states = String(spec.states ?? '0'.repeat(value.length));
  } else if (kind === 'cells') el.states = String(value);
  else if (kind === 'grid') {
    const worded = Array.isArray(value?.[0]), { states } = spec;
    if (!Array.isArray(value) || !value.length || value.length > 16 || value.some((row) => (worded ? !Array.isArray(row) : typeof row !== 'string') || !row.length || row.length > 16 || row.length !== value[0].length)) fail(at, 'grid is a list of 1 to 16 rows of equal length, each a text of states ("0110") or a list of words.');
    for (const [field, size] of [['rows', value.length], ['cols', value[0].length]]) {
      if (spec[field] !== undefined && (!Array.isArray(spec[field]) || spec[field].length !== size)) fail(at, `${field} needs ${size} names.`);
      spec[field]?.forEach((name, i) => words(name, `${at}.${field}[${i}]`, 24));
    }
    if (!worded && states !== undefined) fail(at, 'states goes with rows of words. Rows of digits are states themselves.');
    if (worded && states !== undefined && (!Array.isArray(states) || states.length !== value.length || states.some((row) => typeof row !== 'string' || row.length !== value[0].length))) fail(at, `states needs ${value.length} texts of ${value[0].length} digits, one text for each row.`);
    if (worded) value.forEach((row, i) => row.forEach((w, j) => w === '' || Number.isFinite(w) || words(w, `${here}[${i}][${j}]`, 24)));
    el.states = (worded ? states ?? value.map((row) => '0'.repeat(row.length)) : value).join('');
  } else if (kind === 'bars') {
    if (!Array.isArray(value) || !value.length || value.length > 8 || value.some((b) => !Array.isArray(b) || b.length !== 2 || !Number.isFinite(b[1]) || b[1] < 0)) fail(at, 'bars is a list of 1 to 8 pairs ["name", value].');
    value.forEach((b, i) => words(b[0], `${here}[${i}]`, 24));
    // Charts of the same things are read against each other, so they share one scale across the whole figure.
    const things = value.map((b) => b[0]).sort().join('\n');
    all.scales.set(things, Math.max(all.scales.get(things) ?? 0, ...value.map((b) => b[1])));
    el.scale = () => all.scales.get(things) || 1;
  } else if (kind === 'icon') only(value, at, 'icon', Object.keys(ICONS));
  else words(value, here, { op: 14, text: 400 }[kind] ?? 90);
  if (el.states !== undefined) {
    if (!/^[0-5-]{1,256}$/.test(el.states) || (kind === 'cells' && el.states.length > 32)) fail(at, 'States are digits 0 (empty) to 5, or - for dropped.');
    for (const state of el.states) all.states.add(state);
  }
  const first = (text) => { const plain = plainText(text.replace(/\*\*/g, '')); return [...plain].length > 40 ? [...plain].slice(0, 39).join('') + '…' : plain; };
  el.label = first(['box', 'store', 'docs', 'op'].includes(kind) ? value : spec.name ?? spec.title ?? (kind === 'tokens' ? value.join(' ') : kind === 'cells' ? '□'.repeat(Math.min(4, value.length)) : kind === 'grid' ? '▦' : kind === 'bars' ? value.map((b) => b[0]).join(', ') : value));
  return part(el, all);
}
function part(el, all) {
  el.index = all.parts.push(el) - 1;
  if (all.parts.length > 60) fail(el.at, 'A panel holds at most 60 parts. Split the figure.');
  return el;
}
const chained = (el) => el.joins.length > 0;
const holds = (el, target) => el === target || el.kids.some((k) => holds(k, target));
/** Only a chain, or a single part, lets an arrow through its frame. Parallel parts would read as a sequence. */
const lets = (el) => chained(el) || el.kids.length === 1;
const standing = (dir) => dir !== 'row';
/** Parts without arrows stand across the flow that reaches them, as branches, or along it, as one. A frame that stops the arrow ends the flow. */
function orient(el, flow) {
  if (!el.kids.length) return;
  if (!chained(el) && !el.framed && flow) el.stands = standing(el.dir) === standing(flow) ? 'along' : 'across';
  el.kids.forEach((k) => orient(k, chained(el) ? el.dir : el.framed && !lets(el) ? undefined : flow));
}
/** The parts an arrow into or out of a group belongs to. */
const ends = (el, out) => !el.kids.length ? el.kind === 'dots' ? [] : [el]
  : (chained(el) ? [out ? el.kids.at(-1) : el.kids[0]] : el.kids.filter((k) => !k.spec.idle)).flatMap((k) => ends(k, out));
/** Of parts that stand along a flow, an arrow meets the nearest alone. `kids` are those of a list laid out in direction `dir`. */
const nearest = (kids, dir, flow, out) => { const list = kids.filter((k) => !(k.el ?? k).spec.idle && (k.el ?? k).kind !== 'dots'); return Boolean(out) === (dir === flow || !standing(dir)) ? list.at(-1) : list[0]; };

// ------------------------------------------------------------------ shapes
const rect = (x, y, w, h, fill, stroke, r = 4, dash = '') =>
  `<rect x="${number(x)}" y="${number(y)}" width="${number(w)}" height="${number(h)}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.15"${dash && ` stroke-dasharray="${dash}"`}/>`;
const plate = ({ x, y, w, h }, pad, dx, dy, fill) => `<rect x="${number(x - pad + dx)}" y="${number(y - 1 + dy)}" width="${number(w + 2 * pad)}" height="${number(h + 2)}" fill="${fill}"/>`;
const cell = (x, y, w, h, state, r = 0, line = WIRE) => state === '-' ? rect(x, y, w, h, '#fff', '#98a3ac', r, '3 2.4') : rect(x, y, w, h, STATES[state], state === '0' && line === WIRE ? '#8d99a3' : line, r);
/** A cell and its number in its strip, matrix or chart, for whoever points at it on screen. */
const celled = (svg, i) => svg.replace('<rect ', `<rect data-cell="${i}" `);
const stripped = (el) => el.kind === 'tokens' || (el.kind === 'cells' && !el.spec.vertical);

/** Each returns the size of the shape itself and how to draw it at a place. */
const DRAW = {
  box({ spec }, want) {
    const [fill, stroke] = spec.idle ? ['#fff', '#98a3ac'] : TONES[spec.tone ?? 'gray'];
    const label = setText(spec.box, 13, { max: want.tight ? 100 : 150, balance: true }), sub = spec.sub && setText(spec.sub, 11.5, { max: want.tight ? 100 : 165, balance: true });
    const below = label.h + label.drop + 1, inner = sub ? below + sub.h : label.h, w = Math.max(54, label.w + 22, sub ? sub.w + 18 : 0, want.w ?? 0), h = Math.max(30, inner + 13, want.h ?? 0);
    const outline = (x, y) => rect(x, y, w, h, fill, stroke, 5, spec.idle || spec.dash ? '4 3' : '');
    return { w, h, outline, art: (x, y) => outline(x, y) + textSvg(label, x + w / 2, y + (h - inner) / 2, { fill: spec.idle ? MUTED : INK }) + (sub ? textSvg(sub, x + w / 2, y + (h - inner) / 2 + below, { muted: true }) : '') };
  },
  op({ spec }) {
    const sign = { '⊕': '+', '⊗': '×', '⊙': '·', '*': '×', '-': '−' }[spec.op] ?? spec.op, line = { '+': 'M-5.5 0H5.5M0 -5.5V5.5', '×': 'M-4 -4 4 4M4 -4-4 4', '−': 'M-5.5 0H5.5' }[sign];
    const text = setText(spec.op, 12.5), w = line || text.w <= 15 ? 21 : text.w + 18, [fill, stroke] = spec.tone ? TONES[spec.tone] : ['#fff', WIRE];
    return { w, h: 21, art: (x, y) => (w === 21 ? `<circle cx="${number(x + 10.5)}" cy="${number(y + 10.5)}" r="10" fill="${fill}" stroke="${stroke}" stroke-width="1.15"/>` : rect(x, y, w, 21, fill, stroke, 10.5)) +
      (line ? `<path d="${line}" transform="translate(${number(x + 10.5)} ${number(y + 10.5)})" fill="none" stroke="${INK}" stroke-width="1.3" stroke-linecap="round"/>`
        : sign === '·' ? `<circle cx="${number(x + 10.5)}" cy="${number(y + 10.5)}" r="2" fill="${INK}"/>` : textSvg(text, x + w / 2, y + 10.5 - text.h / 2)) };
  },
  tokens({ spec, states }, want) {
    const texts = spec.tokens.map((t) => setText(t, 12)), given = want.columns?.get(texts.length), gap = 3, tall = 21;
    const widths = given?.widths ?? texts.map((t) => Math.max(20, t.w + 11)), lines = [[]];
    let used = 0;
    widths.forEach((w, i) => { if (lines.at(-1).length && used + w > want.max) { lines.push([]); used = 0; } lines.at(-1).push({ i, w, x: used }); used += w + gap; });
    const w = Math.max(...lines.map((l) => l.at(-1).x + l.at(-1).w)), h = lines.length * (tall + 4) - 4;
    return { w, h, words: [{ x: 0, y: 0, w, h }], mids: lines.length === 1 ? lines[0].map((c) => c.x + c.w / 2) : undefined, art: (x, y) => lines.map((l, k) => l.map((c) => {
      const top = y + k * (tall + 4), state = states[c.i];
      return celled(state === '0' && spec.tone ? rect(x + c.x, top, c.w, tall, ...TONES[spec.tone].slice(0, 2), 2) : cell(x + c.x, top, c.w, tall, state, 2), c.i) + textSvg(texts[c.i], x + c.x + c.w / 2, top + tall / 2 - texts[c.i].h / 2, { fill: state === '-' ? MUTED : INK });
    }).join('')).join('') };
  },
  cells({ spec, states }, want) {
    const given = !spec.vertical && want.columns?.get(states.length), gap = given?.gap ?? 0, list = [...states];
    const widths = given?.widths ?? list.map(() => 14), xs = widths.map((_, i) => widths.slice(0, i).reduce((a, w) => a + w + gap, 0)), long = xs.at(-1) + widths.at(-1);
    const draw = (x, y) => list.map((s, i) => celled(spec.vertical ? cell(x, y + i * 14, 14, 14, s) : cell(x + xs[i], y, widths[i], 14, s, gap ? 1.5 : 0), i)).join('');
    const [w, h] = spec.vertical ? [14, long] : [long, 14];
    return { w, h, words: [{ x: 0, y: 0, w, h }], mids: spec.vertical ? undefined : xs.map((x, i) => x + widths[i] / 2), art: draw };
  },
  grid({ spec, states }, want) {
    const rows = spec.grid, across = rows[0].length, every = [...rows[0]].map((_, j) => j), worded = Array.isArray(rows[0]), most = Math.max(rows.length, across), size = worded ? 21 : most <= 5 ? 22 : most <= 8 ? 19 : most <= 12 ? 16 : 13;
    const side = spec.rows?.map((n) => setText(n, SMALLEST)), head = spec.cols?.map((n) => setText(n, SMALLEST)), left = side ? Math.max(...side.map((t) => t.w)) + 6 : 0, top = head ? 16 : 0;
    // Words set their own column's width, unless all are nearly as long. In a narrow place they break.
    const set = (max) => worded && rows.map((row) => row.map((w) => w === '' ? undefined : setText(String(w), 11.5, { max, balance: true })));
    const wide = (texts) => { const own = every.map((j) => Math.max(size, head ? head[j].w + (worded ? 10 : 4) : 0, ...(texts ? texts.map((row) => (row[j]?.w ?? 0) + 12) : []))), widest = Math.max(...own); return !worded || widest <= 1.3 * Math.min(...own) ? own.map(() => widest) : own; };
    const sum = (list, n = list.length) => list.slice(0, n).reduce((a, b) => a + b, 0);
    let texts = set(), widths = wide(texts);
    if (worded && left + sum(widths) > want.max) { texts = set(Math.max(34, (want.max - left) / across - 12)); widths = wide(texts); }
    const tall = rows.map((_, i) => texts ? Math.max(size, ...texts[i].map((t) => (t?.h ?? 0) + 7)) : size), [w, h] = [sum(widths), sum(tall)], at = (i, j) => [left + sum(widths, j), top + sum(tall, i)];
    return { w: left + w, h: top + h, ax: left + w / 2, ay: top + h / 2, body: { x: left, y: top, w, h }, words: [{ x: left, y: top, w, h }, ...(side ? [{ x: 0, y: top, w: left, h }] : []), ...(head ? [{ x: left, y: 0, w, h: top }] : [])], art: (x, y) =>
      rows.map((_, i) => every.map((j) => {
        const [a, b] = at(i, j), state = states[i * across + j], text = texts && texts[i][j];
        return celled(cell(x + a, y + b, widths[j], tall[i], state, 0, '#5b6872'), i + ',' + j) + (text ? textSvg(text, x + a + widths[j] / 2, y + b + (tall[i] - text.h) / 2, { fill: state === '-' ? MUTED : INK }) : '');
      }).join('')).join('') +
      (side?.map((t, i) => textSvg(t, x + left - 5, y + at(i, 0)[1] + (tall[i] - t.h) / 2, { anchor: 'end' })).join('') ?? '') + (head?.map((t, j) => textSvg(t, x + at(0, j)[0] + widths[j] / 2, y)).join('') ?? '') };
  },
  text({ spec }, want) {
    const [fill, stroke] = TONES[spec.tone ?? (spec.title ? 'yellow' : 'white')], long = [...spec.text].length, pad = 9;
    const most = Math.min(want.w ? want.w - 2 * pad : spec.width ? Math.max(60, spec.width - 2 * pad) : (long > 90 ? 200 : 164) * (want.tight ? .8 : 1), want.max - 2 * pad);
    const title = spec.title && setText(spec.title, 12, { face: 'strong', max: most }), text = setText(spec.text, 11.5, { max: most, face: spec.mono ? 'mono' : 'sans' });
    const strip = title ? title.h + 6 : 0, w = Math.max(60, text.w + 2 * pad, title ? title.w + 2 * pad : 0, want.w ?? 0), h = Math.max(strip + text.h + 13, want.h ?? 0);
    const outline = (x, y) => rect(x, y, w, h, title || !spec.tone ? '#fff' : fill, title || spec.tone ? stroke : '#5f6b75', 5);
    return { w, h, outline, art: (x, y) => outline(x, y) + (title ? `<path d="M${number(x)} ${number(y + strip)}V${number(y + 5)}q0 -5 5 -5H${number(x + w - 5)}q5 0 5 5V${number(y + strip)}Z" fill="${fill}" stroke="${stroke}" stroke-width="1.15"/>` + textSvg(title, x + w / 2, y + 3) : '') +
      textSvg(text, x + pad, y + strip + (h - strip - text.h) / 2, { anchor: 'start', strong: spec.mark && TONES[spec.mark][1] }) };
  },
  store({ spec }, want) {
    const [fill, stroke] = TONES[spec.tone ?? 'gray'], label = setText(spec.store, 13, { max: want.tight ? 90 : 130, balance: true }), sub = spec.sub && setText(spec.sub, 11.5, { max: 140, balance: true });
    const below = label.h + label.drop + 1, inner = sub ? below + sub.h : label.h, w = Math.max(58, label.w + 24, sub ? sub.w + 20 : 0, want.w ?? 0), h = Math.max(46, inner + 23, want.h ?? 0), r = 6.5;
    return { w, h, art: (x, y) => `<path d="M${number(x)} ${number(y + r)}V${number(y + h - r)}a${number(w / 2)} ${r} 0 0 0 ${number(w)} 0V${number(y + r)}" fill="${fill}" stroke="${stroke}" stroke-width="1.15"/><ellipse cx="${number(x + w / 2)}" cy="${number(y + r)}" rx="${number(w / 2)}" ry="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.15"/>` +
      textSvg(label, x + w / 2, y + r + (h - r - inner) / 2) + (sub ? textSvg(sub, x + w / 2, y + r + (h - r - inner) / 2 + below, { muted: true }) : '') };
  },
  docs() {
    const sheet = (x, y) => `<path d="M${number(x)} ${number(y)}h17l7 7v24h-24Z" fill="#fff" stroke="${WIRE}" stroke-width="1.15" stroke-linejoin="round"/>`;
    return { w: 32, h: 39, art: (x, y) => sheet(x + 8, y) + sheet(x + 4, y + 4) + sheet(x, y + 8) + `<path d="M${number(x + 17)} ${number(y + 8)}v7h7M${number(x + 5)} ${number(y + 21)}h14m-14 5h14m-14 5h9" fill="none" stroke="${WIRE}" stroke-width=".95"/>` };
  },
  icon({ spec }) {
    const [fill, stroke] = TONES[spec.tone ?? 'gray'];
    return { w: 32, h: 32, art: (x, y) => `<g transform="translate(${number(x)} ${number(y)})" fill="${fill}" stroke="${stroke}" stroke-width="1.15">${ICONS[spec.icon]}</g>` };
  },
  bars({ spec, scale }) {
    const names = spec.bars.map((b) => setText(b[0], SMALLEST)), values = spec.bars.map((b) => setText(String(b[1]), SMALLEST)), left = Math.max(...names.map((t) => t.w)) + 6, most = Math.max(...spec.bars.map((b) => b[1])), step = 16;
    const long = (i) => 62 * spec.bars[i][1] / scale(), w = Math.max(...values.map((t, i) => left + long(i) + 5 + t.w)), h = names.length * step + 2;
    return { w, h, words: [{ x: 0, y: 0, w: left, h }], art: (x, y) => names.map((t, i) => textSvg(t, x + left - 5, y + 1 + (i + .5) * step - t.h / 2, { anchor: 'end' }) +
      `<rect data-cell="${i}" x="${number(x + left)}" y="${number(y + 4 + i * step)}" width="${long(i)}" height="10" fill="${spec.bars[i][1] === most ? TONES[spec.tone ?? 'blue'][1] : '#c5ccd2'}"/>` + textSvg(values[i], x + left + long(i) + 4, y + 1 + (i + .5) * step - t.h / 2, { anchor: 'start', fill: MUTED })).join('') +
      `<path d="M${number(x + left)} ${number(y)}v${h}" fill="none" stroke="${WIRE}" stroke-width="1"/>` };
  },
  words({ text }) {
    const t = setText(text, 13, { max: 150, balance: true });
    return { w: t.w + 4, h: t.h + 2 + t.drop, ay: t.h / 2 + 1, art: (x, y) => textSvg(t, x + t.w / 2 + 2, y + 1) };
  },
  dots(el, want) {
    const down = want.beside === 'col', at = [2, 8, 14];
    return { w: down ? 4 : 16, h: down ? 16 : 4, art: (x, y) => at.map((d) => `<circle cx="${number(x + (down ? 2 : d))}" cy="${number(y + (down ? d : 2))}" r="1.500" fill="${WIRE}"/>`).join('') };
  },
};

// ------------------------------------------------------------------ layout
const PAD = 12;
/** Room round a laid part. Everything it already holds moves along. */
function grow(node, { l = 0, t = 0, r = 0, b = 0 }) {
  node.w += l + r; node.h += t + b; node.ax += l; node.ay += t; node.core.x += l; node.core.y += t;
  for (const held of [...node.kids, ...node.pieces, ...node.notes]) { held.x += l; held.y += t; }
}
/** Where an arrow comes in and where it goes out, for a list of each direction. */
const SIDES = { row: ['left', 'right'], col: ['top', 'bottom'], up: ['bottom', 'top'] };
/** The sides of a part at which arrows of its own list and of the lists round it arrive and leave. */
const meets = (want, end) => [...((end ? want.feeds : want.fed) && want.flow ? [SIDES[want.flow][end]] : []), ...(want.met?.[end] ?? [])];
/** A name stands under its part, or on the next side that no arrow needs. */
function nameSide(el, want) {
  const taken = [...meets(want, 0), ...meets(want, 1), ...(want.linked?.get(el) ?? [])], order = want.flow === 'row' || want.narrow ? ['bottom', 'top', 'right', 'left'] : ['bottom', 'right', 'top', 'left'];
  return order.find((side) => !taken.includes(side)) ?? 'right';
}
const solid = (node) => node.el.kind === 'store' || (node.el.kind === 'box' && !node.el.kids.length);
/** The list inside a frame, or the list itself. */
const content = (node) => node.framed ? node.kids[0] : node;

/** Strips with as many cells stand cell over cell, wherever they are in a stack. */
function sharedColumns(el) {
  const strips = [], walk = (list) => list.kids.forEach((k) => { if (stripped(k)) strips.push(k); else if (k.kids.length && k.dir !== 'row') walk(k); });
  walk(el);
  const shared = new Map();
  for (const strip of strips) {
    const n = strip.states.length, alike = strips.filter((s) => s.states.length === n);
    if (n < 3 || alike.length < 2 || shared.has(n) || !alike.some((s) => s.kind === 'tokens')) continue;
    shared.set(n, { gap: 3, widths: [...strip.states].map((_, i) => Math.max(...alike.map((s) => s.kind === 'tokens' ? Math.max(20, setText(s.spec.tokens[i], 12).w + 11) : 14))) });
  }
  return shared;
}

function layout(root, links, max, lie, upright) {
  const turned = new Set();
  const lay = (el, want) => dress(el, el.kids.length ? group(el, want) : DRAW[el.kind](el, want), want);

  /** Names stand outside the shape, as papers write them: under it, or beside it where an arrow passes below. */
  function dress(el, made, want) {
    const { spec } = el, node = { ax: made.w / 2, ay: made.h / 2, core: { x: 0, y: 0, w: made.w, h: made.h }, kids: [], pieces: [], notes: [], ...made, el };
    if (made.art) node.pieces.push({ x: 0, y: 0, draw: made.art });
    if (spec.repeat && node.outline) {
      node.pieces.unshift({ x: 8, y: -8, draw: made.outline }, { x: 4, y: -4, draw: made.outline });
      // Over the plates, or under them, or beside them: where no arrow passes.
      const count = setText(spec.repeat, 12), clear = (side) => !meets(want, 0).includes(side) && (!meets(want, 1).includes(side) || (!want.many && count.w + 10 < made.w / 2));
      const [x, y, anchor, more] = clear('top') ? [made.w + 8, -9 - count.h, 'end', { r: 8, t: 9 + count.h }] : clear('bottom') && !spec.name ? [made.w, made.h + 3, 'end', { r: 8, t: 8, b: 3 + count.h }] : [made.w + 15, (made.h - 8 - count.h) / 2, 'start', { r: 15 + count.w, t: 8 }];
      node.pieces.push({ x, y, draw: (a, b) => textSvg(count, a, b, { anchor }) });
      node.notes.push({ x: anchor === 'end' ? x - count.w : x, y, w: count.w, h: count.h, count: true });
      node.core = { x: 0, y: -8, w: made.w + 8, h: made.h + 8 };
      grow(node, more);
    } else if (spec.repeat) {
      // Beside a stack, over a frame that arrows enter from the side.
      const count = setText(spec.repeat, 14), over = want.flow === 'row';
      grow(node, over ? { t: count.h + 2 } : { l: count.w + 7 });
      const x = over ? node.core.x + node.core.w - 2 : 0, y = over ? 0 : node.core.y + node.core.h / 2 - count.h / 2;
      node.pieces.push({ x, y, draw: (a, b) => textSvg(count, a, b, { anchor: over ? 'end' : 'start' }) });
      node.notes.push({ x: over ? x - count.w : x, y, w: count.w, h: count.h, count: true });
    }
    const inside = el.kind === 'box' || el.kind === 'store', name = el.kind === 'docs' ? spec.docs : spec.name, sub = inside ? undefined : spec.sub;
    if (name || sub) {
      const side = nameSide(el, want), beside = side === 'right' || side === 'left', body = node.body ?? node.core, most = beside ? want.narrow ? 84 : 120 : Math.max(want.beside === 'col' ? 150 : 100, body.w + 34);
      const texts = [name && setText(name, 12, { max: most, balance: true }), sub && setText(sub, 11.5, { max: most, balance: true })], [first, second] = texts, w = Math.max(...texts.map((t) => t?.w ?? 0)), h = texts.reduce((sum, t) => sum + (t ? t.h + t.drop : 0), 0);
      const draw = (anchor) => (x, y) => (first ? textSvg(first, x, y, { anchor }) : '') + (second ? textSvg(second, x, y + (first ? first.h + first.drop : 0), { anchor, muted: true }) : '');
      let place;
      if (beside) {
        const right = side === 'right';
        place = { x: right ? node.w + 8 : -8 - w, y: node.ay - h / 2, w, h };
        node.pieces.push({ x: right ? place.x : -8, y: place.y, draw: draw(right ? 'start' : 'end') });
      } else {
        const over = side === 'top', brace = el.kids.length && !node.framed && !over ? 9 : 0, centre = body === node.core ? node.core.x + node.core.w / 2 : node.ax, top = over ? node.core.y - h - 3 : node.core.y + node.core.h + 3 + brace;
        if (brace) { const { x, w: wide } = node.core; node.pieces.push({ x: x + 2, y: top - brace, draw: (a, b) => `<path d="M${number(a)} ${number(b)}q0 4 4 4H${number(a + wide / 2 - 6)}q4 0 4 4q0 -4 4 -4H${number(a + wide - 8)}q4 0 4 -4" fill="none" stroke="${WIRE}" stroke-width="1"/>` }); }
        place = { x: centre - w / 2, y: top, w, h };
        node.pieces.push({ x: centre, y: top, draw: draw('middle') });
      }
      node.notes.push(place);
      grow(node, { l: Math.max(0, -place.x), t: Math.max(0, -place.y), r: Math.max(0, place.x + place.w - node.w), b: Math.max(0, place.y + place.h - node.h) });
    }
    if (spec.step && !node.framed) {
      // On the corner of the shape, or over it, or beside it: never on the part's own words or on an arrow's head. A strip may take one arrow a cell.
      const { x, y, w } = node.core, wide = made.mids ? w : 4, head = [0, 1].some((end) => meets(want, end).includes('top')) ? [{ x: x + (w - wide) / 2, y: y - 12, w: wide, h: 12 }] : [];
      const own = [...(made.words ?? []).map((b) => ({ ...b, x: b.x + x, y: b.y + y })), ...node.notes, ...head], clear = ([a, b]) => !own.some((box) => meet({ x: a - 7.5, y: b - 7.5, w: 15, h: 15 }, box));
      const [a, b] = [[x, y], [x, y - 8], ...(head.length ? [[x - 10, y + 8]] : []), ...node.notes.filter((n) => !n.count).map((n) => [n.x - 10, n.y + n.h / 2])].find(clear) ?? [x, y];
      node.pieces.push({ x: a, y: b, draw: badge(spec.step) });
      node.notes.push({ x: a - 7.5, y: b - 7.5, w: 15, h: 15 });
      grow(node, { l: Math.max(0, 8 - a), t: Math.max(0, 8 - b) });
    }
    return node;
  }

  /** A list, stood upright when it is too wide. Parallel parts that then stand one above the other are held together by a frame. */
  function group(el, want) {
    const turn = want.turn && !el.framed, own = lie ? { row: 'col', col: 'row', up: 'row' }[el.dir] : turn ? { row: want.flow === 'up' ? 'up' : 'col', col: 'row', up: 'up' }[el.dir] : el.dir;
    // However the flow round them is turned, branches stay across it and one unit stays along it.
    const kept = !want.flow || !el.stands || (standing(own) === standing(want.flow)) === (el.stands === 'along'), alone = el.framed && el.kids.length === 1 && want.flow && standing(want.flow);
    const dir = alone ? want.flow : kept ? own : el.stands === 'along' ? want.flow : standing(want.flow) ? 'row' : 'col';
    const inner = { ...want, turn, max: el.framed ? want.max - 2 * PAD : want.max }, room = inner.max;
    let list = arrange(el, dir, { ...inner, slots: undefined }), held = false, beside = false;
    const wide = () => !beside && dir === 'row' && el.kids.length > 1 && (list.w > room + .5 || upright?.has(el.place));
    // Words on two lines and shorter arrows first. Only a row that still does not fit is stood upright.
    if (wide() && !want.tight) { const next = arrange(el, dir, { ...inner, tight: true, slots: undefined }); if (next.w <= room + .5) { inner.tight = true; list = next; } }
    // Branches stay next to each other: one above the other they read as a sequence. Where no frame holds each together, all type may come out a little smaller for it.
    if (wide() && !chained(el) && el.kids.some(chained)) {
      const close = { tight: true, narrow: true }, most = room * (el.kids.some((k) => chained(k) && !k.framed) ? 1.2 : 1) + .5;
      let next = arrange(el, dir, { ...inner, ...close, slots: undefined });
      if (next.w > most) {
        // The wide ones share what the others leave.
        const widths = next.kids.map((n) => n.w).sort((a, b) => a - b);
        let left = room - next.w + widths.reduce((a, b) => a + b, 0), share = widths.length;
        for (const w of widths) { if (w * share > left) break; left -= w; share--; }
        if (share) { close.max = left / share; next = arrange(el, dir, { ...inner, ...close, slots: undefined }); }
      }
      if (next.w <= most && !upright?.has(el.place)) { Object.assign(inner, close); list = next; beside = true; }
    }
    if (wide()) {
      turned.add(el.place);
      held = !chained(el) && !el.framed && Boolean(want.fed || want.feeds);
      list = arrange(el, chained(el) && (want.flow === 'up' || (lie && el.dir === 'up')) ? 'up' : 'col', { ...inner, max: held ? room - 2 * PAD : room, turn: true, ...(held ? { flow: undefined, fed: false, feeds: false } : {}) });
    } else if (inner.slots) list = arrange(el, dir, inner);
    return el.framed || held ? frame(el, list, want, held) : list;
  }

  function frame(el, inner, want, held) {
    const { spec } = el, step = !held && spec.step, [fill, stroke] = held ? ['none', '#a8b2ba'] : spec.dash ? ['none', '#76828c'] : [TONES[spec.tone ?? 'gray'][2], TONES[spec.tone ?? 'gray'][1]];
    const line = (words, size, face) => !held && words ? setText(words, size, { face, max: Math.max(130, inner.w * .8), balance: true }) : undefined, text = line(spec.box, 12.5, 'strong'), under = line(spec.sub, 11.5);
    const below = text ? text.h + (under ? text.drop : 0) : 0, head = text || under ? { w: Math.max(text?.w ?? 0, under?.w ?? 0), h: below + (under?.h ?? 0) } : undefined, left = 9 + (step ? 19 : 0);
    const self = { el, framed: true, held, kids: [inner] }, up = want.flow === 'up', through = want.flow && !stops(self, want.flow) && (up ? want.feeds : want.fed), { frame: last, split: apart } = through ? gate(self, up, want.flow) : {}, need = head ? head.w + left + 10 : step ? 30 : 0;
    // Lines to several parts split under the name, not across it.
    const split = apart && last === self ? SPLIT + 3 : 0;
    const edge = { l: inner.ax + PAD, r: inner.w - inner.ax + PAD, t: inner.ay + (head ? head.h + 13 : step ? 24 : PAD) + split, b: inner.h - inner.ay + PAD };
    // An arrow that runs through the top edge passes to the right of the title.
    if (through) edge.l = Math.max(edge.l, need); else if (edge.l + edge.r < need) { const more = (need - edge.l - edge.r) / 2; edge.l += more; edge.r += more; }
    const least = { ...edge };
    for (const side of 'lrtb') edge[side] = Math.max(edge[side], want.spread?.[side] ?? 0);
    const w = edge.l + edge.r, h = edge.t + edge.b;
    inner.x = edge.l - inner.ax; inner.y = edge.t - inner.ay;
    return { w, h, ax: edge.l, ay: edge.t, framed: true, held, ...(fill !== 'none' && { fill }), dir: inner.dir, kids: [inner], room: { x: [least.l - edge.l, edge.r - least.r], y: [least.t - edge.t, edge.b - least.b] }, title: head ? { x: 7, y: 4, w: need - 10, h: head.h + 2 } : step ? { x: 7, y: 6, w: 16, h: 16 } : undefined,
      art: (x, y) => rect(x, y, w, h, fill, stroke, 8, held || spec.dash ? '5 3.500' : '') + (step ? badge(step)(x + 15, y + 14) : '') + (text ? textSvg(text, x + left, y + 6, { anchor: 'start' }) : '') + (under ? textSvg(under, x + left, y + 6 + below, { anchor: 'start', muted: true }) : '') };
  }

  function arrange(el, dir, want) {
    const row = dir === 'row', chain = chained(el), last = el.kids.length - 1, unit = el.stands === 'along' && want.flow && [0, 1].map((out) => el.kids.indexOf(nearest(el.kids, dir, want.flow, out)));
    const [size, side, axis, along] = row ? ['w', 'h', 'ay', 'ax'] : ['h', 'w', 'ax', 'ay'];
    const columns = row ? undefined : want.columns ?? sharedColumns(el);
    const open = !el.framed || (lets(el) && want.flow === dir && !row), into = meets(want, 0), out = meets(want, 1);
    // A link between two of this list's parts runs along it, so it meets each on the side that faces the other.
    const linked = new Map(want.linked);
    for (const link of links) {
      const [i, j] = [link.from, link.to].map((end) => el.kids.findIndex((k) => holds(k, end)));
      if (i < 0 || j < 0 || i === j) continue;
      for (const [end, side] of [[link.from, i < j ? 1 : 0], [link.to, i < j ? 0 : 1]]) linked.set(end, [...(linked.get(end) ?? []), SIDES[dir][side]]);
    }
    const given = el.kids.map((k, i) => ({
      flow: chain ? dir : want.flow, many: chain && i < last ? stripped(el.kids[i + 1]) : want.many, max: want.max, turn: want.turn, tight: want.tight, narrow: want.narrow, columns, beside: row ? 'row' : 'col', slots: undefined,
      fed: chain ? el.joins.some((j) => j.to === i) || (!i && want.fed && want.flow === dir) : want.fed && (unit ? i === unit[0] : !k.spec.idle),
      feeds: chain ? el.joins.some((j) => j.from === i) || (i === last && want.feeds && want.flow === dir) : want.feeds && (unit ? i === unit[1] : !k.spec.idle),
      // An arrow from outside goes on to the first part, or comes from the last, unless it stops at this list's frame.
      met: !open || k.spec.idle ? [[], []] : unit ? [i === unit[0] ? into : [], i === unit[1] ? out : []] : [!chain || !i ? into : [], !chain || i === last ? out : []], linked,
    }));
    const kids = el.kids.map((k, i) => lay(k, given[i])), again = (i, more) => { Object.assign(given[i], more); kids[i] = lay(el.kids[i], given[i]); };
    const alike = (test, key, least = 0) => {
      const at = kids.flatMap((n, i) => test(n) ? [i] : []), most = Math.max(least, ...at.map((i) => bare(kids[i])[key]));
      at.forEach((i) => { if (bare(kids[i])[key] < most - .1) again(i, { [key]: most }); });
    };

    // Modules of a stack are as wide as each other, and as wide as what is fed into them side by side.
    if (row) alike(solid, 'h');
    else {
      const spans = el.joins.flatMap((j) => [[j.from, j.to], [j.to, j.from]]).flatMap(([a, b]) => {
        if (!solid(kids[a])) return [];
        if (kids[b].mids?.length <= 16) return [kids[b].core.w + 10];
        const list = el.kids[b], parts = !list.kids.length || chained(list) || kids[b].framed ? [] : kids[b].kids.filter((n) => !n.el.spec.idle && n.el.kind !== 'dots');
        return parts.length > 1 && parts.length < 5 ? [parts.at(-1).x + parts.at(-1).ax - parts[0].x - parts[0].ax + 40] : [];
      });
      alike(solid, 'w', Math.max(0, ...spans));
    }
    if (!chain && row) { const wide = kids.filter(solid).map((n) => bare(n).w); if (Math.max(...wide) <= 1.8 * Math.min(...wide)) alike(solid, 'w'); }
    const cards = kids.filter((n) => n.el.kind === 'text').map((n) => bare(n).h);
    if (!row || !chain || Math.max(...cards) <= 1.6 * Math.min(...cards)) alike((n) => n.el.kind === 'text', row ? 'h' : 'w');

    // Branches of the same make share one grid: the same part of each has the same size and place.
    const lists = el.kids.map((k, i) => content(kids[i]));
    if (!chain && last > 0 && el.kids.every((k, i) => chained(k) && lists[i].dir === lists[0].dir && (lists[i].dir === 'row') !== row && k.kids.length === el.kids[0].kids.length)) {
      const main = lists[0].dir === 'row' ? 'w' : 'h', middle = main === 'w' ? 'ax' : 'ay', every = el.kids[0].kids.map((_, n) => n);
      const parts = (n) => el.kids.map((_, i) => content(kids[i]).kids[n]);
      const sizes = every.map((n) => ({ size: Math.max(0, ...parts(n).filter(solid).map((p) => bare(p)[main])) }));
      el.kids.forEach((_, i) => again(i, { slots: sizes }));
      const slots = every.map((n) => ({ ...sizes[n], before: Math.max(...parts(n).map((p) => p[middle])), after: Math.max(...parts(n).map((p) => p[main] - p[middle])), gap: Math.max(...el.kids.map((_, i) => content(kids[i]).gaps[n] ?? 0)) }));
      el.kids.forEach((_, i) => again(i, { slots }));
    }
    if (want.slots) want.slots.forEach((slot, i) => { if (slot.size && solid(kids[i])) again(i, { [size]: slot.size }); });

    // Frames side by side share their height, frames one above the other their width.
    const frames = kids.flatMap((n, i) => n.framed ? [i] : []);
    if (frames.length > 1) {
      const reach = (f) => Math.max(...frames.map((i) => f(kids[i])));
      const spread = row ? { t: reach((n) => n.ay - n.core.y), b: reach((n) => n.core.y + n.core.h - n.ay) } : { l: reach((n) => n.ax - n.core.x), r: reach((n) => n.core.x + n.core.w - n.ax) };
      frames.forEach((i) => again(i, { spread }));
    }

    const dotted = (i) => el.kids[i].kind === 'dots' || el.kids[i + 1]?.kind === 'dots';
    const labels = new Map(el.joins.filter((j) => j.text).map((j) => [j.from, setText(j.text, 11.5, { max: row ? 118 : 130, balance: true })]));
    const beside = new Map(), gaps = el.kids.slice(1).map((_, i) => {
      const join = el.joins.find((j) => j.from === i), text = labels.get(i), across = links.filter((l) => [[l.from, l.to], [l.to, l.from]].some(([a, b]) => holds(el.kids[i], a) && holds(el.kids[i + 1], b)));
      // Several lines that come together or part between the two leave less room beside a link.
      const forks = join ? [kids[i], kids[i + 1]].filter((n, end) => n.el.stands !== 'along' && !stops(n, dir) && ends(n.el, !end).length > 1).length : 0, said = across.filter((l) => l.label);
      const room = Math.max(0, ...said.map((l) => { const t = setText(l.label, 11.5, { max: 120, balance: true }); return row ? t.w + 26 + (l.step ? BADGE : 0) : t.h + 14 + 8 * forks; }));
      if (across.length) beside.set(i, forks && said.length > 0);
      if (across.length && !join) return Math.max(row ? 30 : 26, across.some((l) => l.step) ? 40 : 0, room);
      if (!join) return dotted(i) ? 7 : chain ? 12 : kids[i].framed && kids[i + 1].framed ? 15 : row ? 16 : 13;
      const least = join.sign === '⇒' ? 40 : (row ? want.tight ? 20 : 26 : 21) + (forks ? 6 : 0);
      return Math.max(least, room, text ? row ? text.w + 20 + 16 * forks : text.h + 13 + 8 * forks : 0);
    });

    // Along the list. A residual that starts before the first part needs a piece of wire inside the list.
    const extent = (n) => dir === 'up' ? [n[size] - n[along], n[along]] : [n[along], n[size] - n[along]], lead = el.kids.some((k, i) => k.spec.skip === i && i) ? 13 : 0;
    let at = lead;
    const starts = kids.map((n, i) => {
      const [before, after] = extent(n), slot = want.slots?.[i], start = at + Math.max(0, (slot?.before ?? before) - before);
      at += Math.max(before, slot?.before ?? 0) + Math.max(after, slot?.after ?? 0) + (i < last ? Math.max(gaps[i], slot?.gap ?? 0) : 0);
      return start;
    });
    const total = at;

    // Across it. Loose branches begin or end on one edge, everything else stands on one axis.
    const [p, q] = row ? ['x', 'y'] : ['y', 'x'], flush = !row && !chain && want.flow === 'row' && Boolean(want.fed) !== Boolean(want.feeds);
    const hold = (n) => !flush ? n[axis] : want.fed ? n.core.x : n.core.x + n.core.w;
    let line = Math.max(...kids.map(hold)), wide = line + Math.max(...kids.map((n) => n[side] - hold(n)));
    if (!row) for (const [i, text] of labels) {
      const pair = [kids[i], kids[i + 1]];
      pair.forEach((n) => place(n, -n.ax, 0));
      wide = Math.max(wide, line + 9 + text.w + Math.max(0, ...(course(...pair, dir, beside.has(i)).direct ?? []).map(([, , c]) => c)));
    }
    const skips = el.kids.flatMap((k, i) => {
      if (!k.spec.skip) return [];
      const passed = kids.slice(i - k.spec.skip, i), low = Math.max(...passed.map((n) => n[axis])), high = Math.max(...passed.map((n) => n[side] - n[axis])), under = low <= high;
      return [{ to: i, first: i - k.spec.skip, offset: (under ? -low : high) + (under ? -11 : 11) }];
    });
    const more = Math.max(0, ...skips.map((s) => -s.offset + 3 - line));
    line += more; wide = Math.max(wide + more, ...skips.map((s) => line + s.offset + 3));
    kids.forEach((n, i) => { n[p] = dir === 'up' ? total - starts[i] - n[size] : starts[i]; n[q] = line - hold(n); });

    // Two groups that a link joins are shifted until the linked parts stand above each other, where they can.
    if (!chain && !want.slots) for (const link of links) {
      const i = el.kids.findIndex((k) => holds(k, link.from)), j = el.kids.findIndex((k) => holds(k, link.to));
      if (i < 0 || j < 0 || i === j) continue;
      let off = centre(kids[i], link.from, q) - centre(kids[j], link.to, q);
      const room = (n) => n.framed ? n.room[q] : [-n[q], wide - n[side] - n[q]], [[lowest, highest], [least, most]] = [room(kids[i]), room(kids[j])];
      if (lowest - most > -off || highest - least < -off) continue;
      const order = [[i, -1], [j, 1]].sort(([a], [b]) => { const [x, y] = [room(kids[a]), room(kids[b])]; return y[1] - y[0] - x[1] + x[0]; });
      for (const [k, sign] of order) {
        const n = kids[k], [low, high] = room(n), move = Math.max(low, Math.min(high, sign * off));
        if (n.framed) { n.kids[0][q] += move; n.room[q] = [low - move, high - move]; } else n[q] += move;
        off -= sign * move;
      }
    }

    const taking = kids.filter((n) => !n.el.spec.idle && n.el.kind !== 'dots'), marks = (taking.length ? taking : kids).map((n) => n[p] + n[along]);
    const [w, h] = row ? [total, wide] : [wide, total];
    return { el, w, h, core: { x: 0, y: 0, w, h }, pieces: [], notes: [], [axis]: flush ? wide / 2 : line, [along]: chain ? total / 2 : (Math.min(...marks) + Math.max(...marks)) / 2, dir, kids, gaps, labels, beside, skips };
  }

  const centre = (node, el, q) => {
    if (node.el === el) return node[q] + node.core[q] + node.core[q === 'x' ? 'w' : 'h'] / 2;
    const next = node.kids.find((k) => holds(k.el, el));
    return node[q] + (next ? centre(next, el, q) : 0);
  };
  const node = lay(root, { max });
  node.x = 0; node.y = 0; node.turned = turned;
  return node;
}
/** The size of the shape itself, without the plates of a repeated one. */
const bare = (node) => node.el.spec.repeat && node.outline ? { w: node.core.w - 8, h: node.core.h - 8 } : node.core;
const badge = (n) => (x, y) => `<circle cx="${number(x)}" cy="${number(y)}" r="7.500" fill="${INK}"/><text x="${number(x)}" y="${number(y + 3.9)}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${n}</text>`;

// ------------------------------------------------------------------ arrows
/** A line through its corners, with rounded bends, and its slim heads. A thick arrow is drawn whole. */
function wire(points, { sign = '→', tone, small, branch } = {}) {
  const colour = tone ? TONES[tone][1] : WIRE, toward = ([x1, y1], [x2, y2], by) => { const d = Math.hypot(x2 - x1, y2 - y1) || 1; return [x1 + (x2 - x1) * by / d, y1 + (y2 - y1) * by / d]; };
  const path = points.map((p) => [...p]), n = path.length - 1, size = small ? 5 : 6.8;
  const tip = toward(path[n], path[n - 1], 1.5), tail = branch ? path[0] : toward(path[0], path[1], sign === '↔' || sign === '←' ? 1.5 : 1);
  const head = ([x, y], from) => {
    const [bx, by] = toward([x, y], from, size), [cx, cy] = toward([x, y], from, size * .74), px = (by - y) * .43, py = (x - bx) * .43;
    return `<path d="M${number(x)} ${number(y)} L${number(bx + px)} ${number(by + py)} L${number(cx)} ${number(cy)} L${number(bx - px)} ${number(by - py)}Z" fill="${colour}"/>`;
  };
  if (sign === '⇒') {
    const [[x1, y1], [x2, y2]] = [toward(path[0], path[n], 5), toward(path[n], path[0], 5)], d = Math.hypot(x2 - x1, y2 - y1), at = (a, b) => [x1 + (x2 - x1) * a / d - (y2 - y1) * b / d, y1 + (y2 - y1) * a / d + (x2 - x1) * b / d].map(number).join(' ');
    return { d: '', heads: [`<path d="M${at(d, 0)} L${at(d - 9, 9)} L${at(d - 9, 4.5)} L${at(0, 4.5)} L${at(0, -4.5)} L${at(d - 9, -4.5)} L${at(d - 9, -9)}Z" fill="#dfe4e8" stroke="${WIRE}" stroke-width="1"/>`], colour };
  }
  const forward = sign !== '—' && sign !== '←', backward = sign === '↔' || sign === '←';
  path[n] = forward ? toward(tip, path[n - 1], size * .7) : toward(path[n], path[n - 1], 1);
  path[0] = backward ? toward(tail, path[1], size * .7) : tail;
  let d = `M${number(path[0][0])} ${number(path[0][1])}`;
  for (let k = 1; k < n; k++) {
    const r = Math.min(5, Math.hypot(path[k][0] - path[k - 1][0], path[k][1] - path[k - 1][1]) / 2, Math.hypot(path[k + 1][0] - path[k][0], path[k + 1][1] - path[k][1]) / 2), a = toward(path[k], path[k - 1], r), b = toward(path[k], path[k + 1], r);
    d += ` L${a.map(number).join(' ')} Q${path[k].map(number).join(' ')} ${b.map(number).join(' ')}`;
  }
  return { d: `${d} L${path[n].map(number).join(' ')}`, heads: [...(forward ? [head(tip, points[n - 1])] : []), ...(backward ? [head(tail, points[1])] : [])], colour, dash: sign === '⇢' };
}
const drawn = ({ d, heads, colour, dash }, hidden = '') => (d && `<path d="${d}" fill="none" stroke="${colour}" stroke-width="1.2" stroke-linejoin="round"${dash ? ' stroke-dasharray="4 3"' : ''}${hidden}/>`) + heads.join('').replace(/\/>/g, hidden + '/>');
/** The arrows of one fork or merge are one drawing: a trunk they share is painted once. On screen each keeps its own copy, seen when it is lit. */
function wires(edges) {
  const parts = [], groups = new Map();
  for (const e of edges) groups.set(e.style, [...(groups.get(e.style) ?? []), e]);
  for (const [style, list] of groups) {
    const pairs = new Map(), all = (arrows) => ({ ...arrows[0], d: [...new Set(arrows.map((a) => a.d))].join(' '), heads: [...new Set(arrows.flatMap((a) => a.heads))] });
    for (const e of list) { const key = e.from.index === undefined || e.to.index === undefined ? '' : `data-arch-from="${e.from.index}" data-arch-to="${e.to.index}"`; pairs.set(key, [...(pairs.get(key) ?? []), wire(e.points, style)]); }
    const whole = drawn(all([...pairs.values()].flat())), place = `data-at="${style.at}"`;
    if (pairs.size === 1) { const [attrs] = pairs.keys(); parts.push({ svg: whole, attrs: attrs ? `${attrs} ${place}` : place }); continue; }
    parts.push({ svg: whole, attrs: `data-arch-wires="" ${place}` });
    for (const [attrs, arrows] of pairs) if (attrs) parts.push({ svg: '', screen: drawn(all(arrows), ' opacity="0"'), attrs: `${attrs} ${place}` });
  }
  return parts;
}

/** Whether an arrow in direction `dir` ends at the frame of `node`. */
const stops = (node, dir) => node.framed && (node.held || dir === 'row' || content(node).dir !== dir || !lets(node.el));
/** The parts of a list that an arrow in direction `dir` goes on to, or comes from. */
const reached = (node, out, dir) => {
  const { kids, dir: own } = content(node);
  return chained(node.el) ? [kids[out ? kids.length - 1 : 0]] : node.el.stands === 'along' ? [nearest(kids, own, dir, out)] : kids.filter((n) => !n.el.spec.idle && n.el.kind !== 'dots');
};
/** The innermost frame that all lines of an arrow run through, by the edge that carries its name, and whether they split there. */
function gate(node, out, dir, frame) {
  if (dir === 'row' || (dir === 'up') !== Boolean(out) || (node.el.kids.length && stops(node, dir))) return { frame };
  const next = node.el.kids.length ? reached(node, out, dir) : [], inside = node.framed ? node : frame;
  return next.length === 1 ? gate(next[0], out, dir, inside) : { frame: inside, split: next.length > 1 };
}
/** How far over the parts of a frame the line splits. */
const SPLIT = 13;
const place = (n, x, y) => { n.X = x; n.Y = y; n.at = { x: x + n.core.x, y: y + n.core.y, w: n.core.w, h: n.core.h }; n.kids.forEach((k) => place(k, x + k.x, y + k.y)); };
const axis = (node, dir) => dir === 'row' ? node.Y + node.ay : node.X + node.ax;
/** What an arrow in direction `dir` meets: each part the path goes on with, the outline it stops at, and the bends of its line inside the frames round it, from the part outwards. */
function anchors(node, out, dir) {
  const c = axis(node, dir);
  if (!node.el.kids.length) return [{ el: node.el, box: node.at, c, mids: node.mids, bends: [] }];
  const found = reached(node, out, dir).flatMap((n) => anchors(n, out, dir));
  if (stops(node, dir)) return found.map((a) => ({ ...a, box: node.at, c, mids: undefined, bends: [] }));
  const { frame, split } = gate(node, out, dir);
  return split && frame === node ? found.map((a) => ({ ...a, bends: [...a.bends, { at: content(node).Y - SPLIT, c }] })) : found;
}
/** Where the line of an anchor runs outside the frames round it. */
const outside = (a) => a.bends.at(-1)?.c ?? a.c;
/** Both ends of an arrow from `a` to `b`, and the straight lines between them where each part faces the other side. `shared`: a link runs between the two as well. */
function course(a, b, dir, shared) {
  let from = anchors(a, true, dir), to = anchors(b, false, dir), small = false;
  const row = dir === 'row', within = (box, c) => c >= (row ? box.y : box.x) + 7 && c <= (row ? box.y + box.h : box.x + box.w) - 7, places = (list) => new Set(list.map((x) => Math.round(outside(x) * 10))).size;
  // One line goes for all through the edge that carries the name of a frame.
  const shut = gate(a, true, dir).frame ?? gate(b, false, dir).frame;
  // Every token goes into a module that stands right above it.
  if (!row && !shut && !shared && !a.framed && !b.framed && from.length === 1 && to.length === 1) for (const [strip, other, set] of [[from[0], to[0], (l) => { from = l; }], [to[0], from[0], (l) => { to = l; }]]) {
    if (strip.mids?.length <= 16 && strip.mids.length > 1 && other.el.kind === 'box' && !other.el.kids.length && strip.mids.every((m) => within(other.box, strip.box.x + m))) { set(strip.mids.map((m) => ({ ...strip, c: strip.box.x + m }))); small = true; break; }
  }
  const direct = shut && places(from) + places(to) > 2 ? undefined : to.length === 1 && from.every((s) => within(to[0].box, outside(s))) ? from.map((s) => [s, to[0], outside(s)]) : from.length === 1 && to.every((t) => within(from[0].box, outside(t))) ? to.map((t) => [from[0], t, outside(t)]) : undefined;
  return { from, to, small, direct, merge: !direct && places(from) > 1, fork: !direct && places(to) > 1 };
}

function connect(root, links) {
  const edges = [], notes = [], add = (from, to, points, style) => edges.push({ from, to, points, style });
  const lists = [], residuals = [], walk = (node, frame) => { if (node.kids.length && !node.framed) lists.push({ ...node, frame }); node.kids.forEach((k) => walk(k, node.framed ? node.at : undefined)); };
  walk(root);
  for (const node of lists) {
    const { dir } = node, row = dir === 'row', step = dir === 'up' ? -1 : 1;
    const leave = (box) => row ? box.x + box.w : step > 0 ? box.y + box.h : box.y, reach = (box) => row ? box.x : step > 0 ? box.y : box.y + box.h;
    const point = (main, c) => row ? [main, c] : [c, main], same = (c, d) => Math.abs(c - d) < .5;
    const trail = (a, edge) => { const list = [point(edge(a.box), a.c)]; let { c } = a; for (const bend of a.bends) { if (!same(c, bend.c)) list.push(point(bend.at, c), point(bend.at, bend.c)); c = bend.c; } return list; };
    for (const join of node.el.joins) {
      const [a, b] = [node.kids[join.from], node.kids[join.to]], { from, to, small, direct, merge, fork } = course(a, b, dir, node.beside.has(join.from)), style = { sign: join.sign, at: join.at, small };
      const ordered = (s, t) => join.sign === '←' ? [t.el, s.el] : [s.el, t.el], text = node.labels.get(join.from);
      const outer = (n) => ({ x: n.X, y: n.Y, w: n.w, h: n.h }), start = leave(outer(a)), end = reach(outer(b));
      // Several lines come together at `joins` and part at `parts`: half-way, or at either end of the words that stand by the one line between.
      const trunk = merge && !fork ? outside(to[0]) : merge ? axis(a, dir) : outside(from.at(-1)), crowded = node.beside.get(join.from), apart = crowded || text && (row || (merge && fork));
      const joins = apart ? start + (row || crowded ? 14 : 6) * step : (start + end) / 2, parts = apart ? end - (row || crowded ? 14 : 11) * step : (start + end) / 2;
      const line = (c, d) => {
        if (merge && fork && apart) return [...(same(c, trunk) ? [] : [point(joins, c), point(joins, trunk)]), ...(same(d, trunk) ? [] : [point(parts, trunk), point(parts, d)])];
        return same(c, d) ? [] : [point(merge ? joins : parts, c), point(merge ? joins : parts, d)];
      };
      const run = (s, t, c = outside(s), d = outside(t)) => [...trail(s, leave), ...line(c, d), ...trail(t, reach).reverse()];
      if (direct) for (const [s, t, c] of direct) add(...ordered(s, t), run(s.bends.length ? s : { ...s, c }, t.bends.length ? t : { ...t, c }, c, c), style);
      else for (const s of from) for (const t of to) add(...ordered(s, t), run(s, t), style);
      if (text) {
        const near = merge ? joins : row ? leave(from[0].box) : start, far = fork ? parts : end, thick = join.sign === '⇒' ? 7 : 0;
        notes.push(row ? { text, at: join.at, x: (near + far) / 2 - (fork ? 0 : 2), y: trunk - text.h - 2 - thick, anchor: 'middle' } : { text, at: join.at, x: Math.max(trunk, ...(direct ?? []).map(([, , c]) => c)) + 7 + thick, y: (near + far) / 2 - text.h / 2, anchor: 'start' });
      }
    }
    for (const skip of node.skips) {
      residuals.push({ node, skip, op: node.kids[skip.to], entry: anchors(node.kids[skip.first], false, dir), step, point, reach, row });
    }
  }
  // Residuals come last: the wire they start from may enter the list from outside.
  for (const { node, skip, op, entry, step, point, reach, row } of residuals) {
    const feeders = [...new Set(edges.filter((e) => entry.some((t) => t.el === e.to)).map((e) => e.from))];
    if (!feeders.length) fail(op.el.at, 'skip needs an arrow into the first part it passes. The residual starts on that wire.');
    const start = reach(entry[0].box) - step * 11, lane = (row ? node.Y + node.ay : node.X + node.ax) + skip.offset, middle = row ? op.at.x + op.at.w / 2 : op.at.y + op.at.h / 2;
    const side = row ? (skip.offset > 0 ? op.at.y + op.at.h : op.at.y) : skip.offset > 0 ? op.at.x + op.at.w : op.at.x;
    const style = { branch: true, at: op.el.at + '.skip' };
    // An arrow that stopped at the frame goes on from the frame's edge, so the residual has a wire to start on.
    if (node.frame && !edges.some((e) => entry.some((t) => t.el === e.to && Math.abs(e.points.at(-1)[row ? 0 : 1] - reach(t.box)) < 1))) {
      const { x, y, h } = node.frame, edge = row ? x : step > 0 ? y : y + h;
      for (const from of feeders) for (const t of entry) add(from, t.el, [point(edge, t.c), point(reach(t.box), t.c)], style);
    }
    for (const from of feeders) add(from, op.el, [point(start, entry[0].c), point(start, lane), point(middle, lane), point(middle, side)], style);
  }
  detour(root, links, edges, notes);
  return { edges, notes };
}

/** What a writer is told of a link without words whose arrows all stand there already. */
function repeated(links, edges) {
  const dashed = (e) => e.style.sign === '⇢';
  for (const link of links) {
    if (link.label || link.step) continue;
    const own = edges.filter((e) => e.style.at === link.at);
    const others = own.map((e) => edges.slice(0, edges.indexOf(e)).find((o) => o.style.at !== link.at && o.from === e.from && o.to === e.to && dashed(o) === dashed(e)));
    if (others.every(Boolean)) return `${link.at} draws a second arrow from ${link.from.label ?? '…'} to ${link.to.label ?? '…'}: ${others[0].style.at} joins them already. ` +
      (links.some((l) => l.at === others[0].style.at) ? 'Drop one of them.' : `Drop the link, or take ${link.to.label ?? 'the part'} out of that list if the arrow is not meant for it.`);
  }
}

/** The disc of a number and the gap after it. */
const BADGE = 19;
/** The words of an arrow, with the number before them if it has one, or that number alone. */
function noteBox({ text, x, y, anchor, step }) {
  const w = text ? text.w + (step ? BADGE : 0) : 15, h = text ? text.h : 15;
  return { x: anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2, y, w, h };
}
const meet = (a, b, by = 0) => a.x < b.x + b.w + by && b.x < a.x + a.w + by && a.y < b.y + b.h + by && b.y < a.y + a.h + by;
/** Links between parts that are no neighbours find their own way round everything else. */
function detour(root, links, edges, notes) {
  if (!links.length) return;
  const boxes = new Map(), blocks = [], borders = [], frames = [], walk = (node) => {
    if (!boxes.has(node.el)) boxes.set(node.el, node.at);
    if (!node.kids.length) blocks.push(node.at);
    if (node.framed) { const { x, y, w, h } = node.at; frames.push(node); borders.push([x, y, x + w, y], [x, y + h, x + w, y + h], [x, y, x, y + h], [x + w, y, x + w, y + h]); }
    if (node.title) blocks.push({ x: node.at.x + node.title.x, y: node.at.y + node.title.y, w: node.title.w, h: node.title.h });
    node.notes?.forEach((n) => blocks.push({ x: node.X + n.x, y: node.Y + n.y, w: n.w, h: n.h }));
    node.kids.forEach(walk);
  };
  walk(root);
  notes.forEach((n) => blocks.push(noteBox(n)));
  const lines = edges.flatMap((e) => e.points.slice(1).map((p, k) => [...e.points[k], ...p]));
  for (const link of links) {
    const from = boxes.get(link.from), to = boxes.get(link.to), within = [link.from, link.to].filter((el) => el.kids.length).map((el) => boxes.get(el));
    const around = [...blocks.filter((b) => !within.some((f) => b !== f && b.x >= f.x && b.y >= f.y && b.x + b.w <= f.x + f.w && b.y + b.h <= f.y + f.h)), ...within];
    const rooms = frames.filter((n) => !holds(n.el, link.from) && !holds(n.el, link.to)).map((n) => n.at);
    const points = route(from, to, { blocks: around, lines, borders, rooms }) ?? [[from.x + from.w / 2, from.y + from.h / 2], [to.x + to.w / 2, to.y + to.h / 2]];
    const out = ends(link.from, true), into = ends(link.to, false), legs = points.slice(1).map((p, k) => [...points[k], ...p]);
    const style = { sign: link.dash ? '⇢' : '→', tone: link.tone, at: link.at };
    for (const a of out) for (const b of into) edges.push({ from: a, to: b, points, style });
    if (link.label || link.step) {
      const { step } = link, wrap = (max) => setText(link.label, 11.5, { max, balance: true }), whole = link.label && wrap(120);
      const texts = !whole ? [undefined] : [whole, ...(whole.w < 44 ? [] : [.62, .42]).map((part) => wrap(whole.w * part)).filter((t, k, all) => t.w < (all[k - 1] ?? whole).w - 1)];
      const places = texts.flatMap((text, lines) => legs.map((leg) => ({ leg, long: Math.abs(leg[0] - leg[2]) + Math.abs(leg[1] - leg[3]) })).sort((a, b) => b.long - a.long).flatMap(({ leg: [x1, y1, x2, y2] }) => [.5, .4, .6, .3, .7, .2, .8, .1, .9].flatMap((k) => {
        const x = x1 + (x2 - x1) * k, y = y1 + (y2 - y1) * k;
        if (!text) return [{ step, x, y: y - 7.5, anchor: 'middle' }];
        return [...(y1 === y2 ? [{ x, y: y - text.h - 2, anchor: 'middle' }, { x, y: y + 3, anchor: 'middle' }] : [{ x: x + 6, y: y - text.h / 2, anchor: 'start' }, { x: x - 6, y: y - text.h / 2, anchor: 'end' }]), { x, y: y - text.h / 2, anchor: 'middle' }].map((n) => ({ text, step, lines, ...n }));
      })));
      // Clear of everything, in as few lines as fit; or else on its own arrow, on another's, and over words or a part only where nothing else is left.
      const weigh = (n) => {
        const box = noteBox(n), wide = { ...box, x: box.x - 4, w: box.w + 8 }, under = (all, area) => all.filter(([x1, y1, x2, y2]) => meet(area, { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x1 - x2), h: Math.abs(y1 - y2) }, .5)).length;
        // Words on a line stand on a plate, which reaches a little further than they do, and less far beside another line.
        const own = n.text ? under(legs, wide) : 0, all = [...lines, ...borders], close = under(all, wide), crossed = under(all, box), parts = blocks.filter((b) => meet(box, b, 1)).length;
        return { n, over: own + crossed + parts > 0, pad: close > crossed ? 1 : 3, cost: 100 * parts + 3 * crossed + own + (close - crossed) / 2 + (n.lines ?? 0) / 10 };
      };
      const best = places.map(weigh).reduce((a, b) => b.cost < a.cost ? b : a);
      const box = noteBox(best.n), [x, y] = [box.x + box.w / 2, box.y + box.h / 2], behind = frames.findLast(({ at }) => x > at.x && x < at.x + at.w && y > at.y && y < at.y + at.h);
      notes.push({ ...best.n, at: link.at, ...(best.over && { plate: behind?.fill ?? '#ffffff', pad: best.pad }) });
      blocks.push(box);
    }
    lines.push(...legs);
  }
}

// ------------------------------------------------------------------ a panel
const say = (el, top) => {
  if (!el.kids.length) return el.kind === 'dots' ? '…' : el.label;
  const body = el.kids.map((k, i) => (i ? el.joins.some((j) => j.to === i) ? ' → ' : chained(el) ? ', ' : ' | ' : '') + say(k)).join('');
  return el.label ? `${el.label} [${body}]` : top || el.kids.length === 1 ? body : `(${body})`;
};
/** A figure that only names its steps says no more than a sentence would. */
const names = (root, links) => {
  const plain = (el) => el.kids.length ? !el.framed && !el.spec.repeat && chained(el) && el.kids.every(plain) : el.kind === 'words' || (el.kind === 'box' && !el.spec.sub && !el.spec.repeat && !/\$/.test(el.spec.box));
  return !links.length && plain(root) && root.kids.filter((k) => k.kind === 'box').length > 2;
};

/** Reads a panel once. `draw` lays it out for a width: rows that do not fit stand upright. With `lie`, stacks run from left to right. */
export function flow(panel, at, { legend, steps, scales }) {
  const dirs = LISTS.filter((d) => panel[d] !== undefined);
  if (dirs.length !== 1) fail(at, 'A flow holds one of row, col or up.');
  const odd = Object.keys(panel).find((k) => !['kind', 'title', 'links', dirs[0]].includes(k));
  if (odd) fail(at, `"${odd}" is not a field of a flow panel. It takes title, row, up or col, and links.`);
  const all = { parts: [], ids: new Map(), states: new Set(), tones: new Set(), scales, steps, stepped: new Set() }, root = read({ [dirs[0]]: panel[dirs[0]] }, at, all);
  orient(root);
  if (!all.parts.length) fail(at, 'Draw at least one part.');
  if (panel.links !== undefined && (!Array.isArray(panel.links) || panel.links.length > 16)) fail(at, 'links is a list of at most 16 links.');
  const links = (panel.links ?? []).map((link, i) => {
    const here = `${at}.links[${i}]`, extra = Object.keys(link ?? {}).find((k) => !['from', 'to', 'label', 'dash', 'tone', 'step'].includes(k));
    if (extra) fail(here, `"${extra}" is not a field of a link. It takes from, to, label, dash, tone and step.`);
    const [from, to] = ['from', 'to'].map((end) => all.ids.get(link?.[end]) ?? fail(here, `No part has the id ${JSON.stringify(link?.[end])}.`));
    if (from === to) fail(here, 'A link joins two parts.');
    for (const [part, frame] of [[from, to], [to, from]]) if (holds(frame, part)) fail(here, `${part.label ?? 'A part'} stands inside ${frame.label ?? 'the other'}. A link joins two parts that stand apart.`);
    if (link.label !== undefined) words(link.label, here + '.label', 60);
    numbered(link, here, all);
    all.tones.add(link.tone);
    return { ...link, at: here, tone: only(link.tone, here, 'tone', Object.keys(TONES)), from, to };
  });
  if (Object.keys(legend ?? {}).some((key) => key in STATES)) for (const state of all.states) if (state !== '0' && !(state in legend)) fail(at, `State ${state} is drawn but the legend does not explain it.`);
  // Panels made of the same lists and parts are compared, so their lists carry the same names.
  const make = (el, place) => { el.place = place; return el.kind + (el.dir ?? '') + (el.kids.length ? `(${el.kids.map((k, i) => make(k, place + '.' + i)).join(' ')})` : ''); };
  return {
    make: make(root, ''), states: all.states, tones: all.tones, steps: all.stepped, plain: names(root, links),
    description: say(root, true) + links.map((l) => `; ${l.from.label ?? '…'} → ${l.to.label ?? '…'}` + (l.label ? ` (${plainText(l.label)})` : '')).join(''),
    /** `upright` names lists that stand upright although they would fit. */
    draw(max, lie, upright) {
      const node = layout(root, links, max, lie, upright);
      place(node, 0, 0);
      const { edges, notes } = connect(node, links), marks = [{ x: 0, y: 0, w: node.w, h: node.h }, ...notes.map(noteBox), ...edges.flatMap((e) => e.points.map(([x, y]) => ({ x: x - 3, y: y - 3, w: 6, h: 6 })))];
      const left = Math.min(...marks.map((m) => m.x)) - 8, top = Math.min(...marks.map((m) => m.y)) - 8, dx = -left, dy = -top;
      const frames = [], shapes = [], body = (n) => n.pieces.map((p) => p.draw(n.X + p.x + dx, n.Y + p.y + dy)).join('');
      const walk = (n) => {
        const place = `data-at="${n.el.at}"`;
        if (n.el.index !== undefined) {
          const { spec, label, index } = n.el;
          shapes.push({ svg: body(n), attrs: `data-arch-node="${index}" ${place} data-label="${escape(label)}"` + (spec.step ? ` data-step="${spec.step}"` : '') + (spec.note ? ` data-note="${escape(spec.note)}"` : '') });
        } else if (n.pieces?.length) frames.push({ svg: body(n), attrs: (n.framed && !n.held ? `data-frame="${escape(n.el.label ?? '')}" ` : '') + place });
        n.kids.forEach(walk);
      };
      walk(node);
      return {
        width: Math.max(...marks.map((m) => m.x + m.w)) + dx + 8, height: Math.max(...marks.map((m) => m.y + m.h)) + dy + 8, axis: node.ax + dx, smallest: SMALLEST, turned: node.turned, repeated: repeated(links, edges),
        parts: [...frames, ...wires(edges.map((e) => ({ ...e, points: e.points.map(([x, y]) => [x + dx, y + dy]) }))), ...shapes, ...notes.map((n) => {
          const box = noteBox(n), number = n.step ? badge(n.step)(box.x + 7.5 + dx, box.y + box.h / 2 + dy) : '';
          if (!n.text) return { svg: number, attrs: `data-at="${n.at}"` };
          const svg = n.step ? textSvg(n.text, box.x + BADGE + dx, n.y + dy, { anchor: 'start' }) + number : textSvg(n.text, n.x + dx, n.y + dy, { anchor: n.anchor });
          // Words that stand on a line break it, as in a paper.
          return { svg: (n.plate ? plate(box, n.pad, dx, dy, n.plate) : '') + svg, attrs: `data-at="${n.at}"` };
        })],
      };
    },
  };
}

/** One entry of the legend: a cell in its state or a chip in the colour of the boxes, and what it means. */
export function legendEntry(key, meaning) {
  const text = setText(meaning, 12), chip = TONES[key] ? 17 : 12;
  return { state: key, width: chip + 6 + text.w, height: 17, art: (x, y) => (TONES[key] ? rect(x + .6, y + 2, 16, 12, TONES[key][0], TONES[key][1], 3) : cell(x + .6, y + 2, 12, 12, key, 1)) + textSvg(text, x + chip + 6, y + 8 - text.h / 2, { anchor: 'start' }) };
}
