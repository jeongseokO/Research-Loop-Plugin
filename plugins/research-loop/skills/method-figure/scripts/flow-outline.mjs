// A figure that leaves the page meets programs without KaTeX's faces: its formulas leave as outlines.
import { GLYPHS } from './flow-glyphs.mjs';
import { escape, letter, number } from './flow-text.mjs';

const FACES = [['KaTeX_Math', 'it'], ['KaTeX_Caligraphic', 'cal'], ['KaTeX_AMS', 'bb'], ['KaTeX_Main', 'rm']];
const attributes = (text) => Object.fromEntries([...text.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const plain = (text) => text.replace(/&(lt|gt|quot|#39|amp);/g, (_, name) => ({ lt: '<', gt: '>', quot: '"', '#39': "'", amp: '&' })[name]);
const glyph = (c, face) => GLYPHS[face]?.[c] ?? GLYPHS.rm[c] ?? GLYPHS.it[c];

/** The pieces of one line of text, each in one face. */
function pieces(line, body) {
  return [...body.matchAll(/<tspan([^>]*)>([^<]*)<\/tspan>|([^<]+)/g)].map(([, own, inner, bare]) => {
    const a = attributes(own ?? ''), family = a['font-family'] ?? '', weight = a['font-weight'];
    const named = FACES.find(([name]) => family.startsWith(name))?.[1];
    return {
      text: plain(inner ?? bare), size: Number(a['font-size'] ?? line['font-size']), dx: Number(a.dx ?? 0), dy: Number(a.dy ?? 0),
      face: named === 'rm' && weight ? 'bf' : named ?? (/Mono/.test(family) ? 'mono' : weight ? 'strong' : 'sans'), formula: Boolean(named),
      // Without KaTeX's names a word that stays a word is set in the faces named after them.
      style: Object.entries({ fill: a.fill, 'font-style': a['font-style'], 'font-weight': weight ?? line['font-weight'], 'font-family': family.replace(/KaTeX_\w+,/g, '') })
        .filter(([, value]) => value).map(([name, value]) => ` ${name}="${value}"`).join(''),
    };
  });
}

/** The same picture with every letter of a formula drawn. The words round them stay words, each where the letters before it end. */
export const outlined = (svg) => svg.replace(/<text ([^>]*)>(.*?)<\/text>/gs, (whole, own, body) => {
  if (!body.includes('KaTeX_')) return whole;
  const line = attributes(own), runs = pieces(line, body), wide = (text, face, size) => [...text].reduce((w, c) => w + letter(c, face), 0) * size;
  const total = runs.reduce((w, run) => w + run.dx + wide(run.text, run.face, run.size), 0);
  let x = Number(line.x) - (line['text-anchor'] === 'middle' ? total / 2 : line['text-anchor'] === 'end' ? total : 0), y = Number(line.y);
  const drawn = runs.map((run) => {
    x += run.dx; y += run.dy;
    return (run.formula ? [...run.text] : [run.text]).map((part) => {
      const from = x, outline = run.formula && glyph(part, run.face), k = number(run.size) / 1000;
      x += wide(part, run.face, run.size);
      if (outline) return `<path transform="translate(${number(from)} ${number(y)}) scale(${k} ${-k})"${/ fill="[^"]*"/.exec(run.style)?.[0] ?? ''} d="${outline}"/>`;
      // Set round its middle: where another program's letters are wider, neither neighbour is run over.
      const said = part.trim(), lead = wide(part.slice(0, part.length - part.trimStart().length), run.face, run.size);
      return said && `<text x="${number(from + lead + wide(said, run.face, run.size) / 2)}" y="${number(y)}" text-anchor="middle" font-size="${number(run.size)}"${run.style}>${escape(said)}</text>`;
    }).join('');
  }).join('');
  return `<g fill="${line.fill}">${drawn}</g>`;
});
