// The words and small formulas of a figure: set, measured and written without a browser.
// Letter widths are those of Arial and of KaTeX's faces, in hundredths of the type size.
export const INK = '#1b2229', MUTED = '#5b6771';
export const escape = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const number = (n) => String(Math.round(n * 100) / 100);

const table = (text) => Object.fromEntries(text.split(' ').flatMap((entry) => {
  const at = entry.lastIndexOf(':');
  return [...entry.slice(0, at)].map((c) => [c, Number(entry.slice(at + 1)) / 100]);
}));
const letters = (lower, upper) => Object.fromEntries([...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ']
  .map((c, i) => [c, Number((lower + ' ' + upper).split(' ')[i]) / 100]));
const signs = table("()⟨⟩:39 {}/^∖∅∥∙∘∗⋆ˆ˜ˉ:50 [],.:;|!'′⋅˙:28 =+<>−×±≤≥≈≠∼∝⊤⊥⊙⊕⊗≡≃≅⊂⊃⊆⊇≺≻■&@:78 ∈∉∪∩∧∨¬:67 ∂:53 ∞→←⇒⇔↔↦≪≫:100 …⋯:117 √∇%#:83 △:89 ∑:106 ∏:94 ℓ∫:42 ⌊⌋⌈⌉†:44 ↑↓:50 ∀∃:56 -:33 ?:47");
const digits = (width) => table('0123456789:' + width);
export const WIDTHS = {
  sans: table("':19 ijl‘’:22 |:26 .,:;!/\\[]ftI·:28 r()-“”{}:33 \":36 *:39 csvxyzkJ:50 +=<>~×−±≈≤≥:58 FTZ:61 ABEKPSVXY&:67 wCDHNRU:72 GOQ:78 mM:84 %:89 W:95 …—→←@:100"),
  it: { ...table('α:64 βπσ:57 γρϱ:52 δζξτ:44 ϵ:41 εθ:47 ϑ:59 η:50 ι:35 κλ:58 μϕ:60 ν:49 ς:36 υ:54 φψ:65 χ:63 ω:62 ϖ:83'), ...letters('53 43 43 52 47 49 48 58 34 41 52 30 88 60 48 50 45 45 47 36 57 48 72 57 49 47', '75 76 71 83 74 64 79 83 44 55 85 68 97 80 76 64 79 76 61 58 68 58 94 83 58 68') },
  rm: { ...signs, ...digits(50), ...table('Γ:63 Δ:83 ΘΨ:78 Λ:69 Ξ:67 ΣΦΩ:72 Π:75 Υ:78'), ...letters('50 56 44 56 44 31 50 56 28 31 53 28 83 56 50 56 53 39 39 39 56 53 72 53 53 44', '75 71 72 76 68 65 78 75 36 51 78 62 92 75 78 68 78 74 56 72 75 75 103 75 75 61') },
  bf: { ...digits(58), ...letters('56 64 51 64 53 35 57 64 32 35 61 32 96 64 57 64 61 47 45 45 64 61 83 61 61 51', '87 82 83 88 76 72 90 90 44 59 90 69 109 90 86 79 86 86 64 80 88 87 119 87 87 70') },
  cal: letters('53 43 43 52 47 49 48 58 34 41 52 30 88 60 48 50 45 45 47 36 57 48 72 57 49 47', '80 66 53 77 53 72 59 84 54 68 76 69 120 82 80 70 82 85 61 54 63 61 99 71 67 72'),
  bb: letters('50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50', '72 67 72 72 67 61 78 78 39 50 78 67 94 72 78 61 78 72 56 67 72 72 100 72 72 67'),
};
export function letter(c, face) {
  if (/[\u0300-\u036f\u20d7]/.test(c)) return 0;
  if (/[\uac00-\ud7a3]/.test(c)) return .95;
  if (/[\u1100-\u11ff\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]/.test(c)) return 1;
  if (face === 'mono') return .6;
  if (face === 'strong') return letter(c, 'sans') * 1.07;
  if (face === 'sans') return c === ' ' ? .28 : WIDTHS.sans[c] ?? .56;
  return WIDTHS[face][c] ?? WIDTHS.rm[c] ?? .57;
}
// KaTeX's letters look small beside Arial of the same size.
const FORMULA = 1.15, isFormula = (face) => face in WIDTHS && face !== 'sans';
const scale = (run) => run.s * (isFormula(run.face) ? FORMULA : 1);
const runWidth = (run) => run.dx + [...run.t].reduce((w, c) => w + letter(c, run.face), 0) * scale(run) + (run.end ?? 0);
// A slanted letter leans into upright text that follows it. TeX gives it this much room.
const LEAN = { V: .22, Y: .22, F: .14, P: .14, T: .14, W: .14, U: .11, N: .11, M: .11, J: .1, f: .11, H: .08, I: .08, X: .08, C: .07, K: .07, Z: .07, E: .06 };
// An accent stands on the run `over` which it was set: what follows goes by that one.
const bearer = (run) => run?.over ?? run;
const lean = (run) => run?.face === 'it' ? (LEAN[run.t.at(-1)] ?? 0) * run.s * FORMULA : 0;
const runsWidth = (runs) => runs.reduce((w, run) => w + runWidth(run), 0);

const pairs = (text) => Object.fromEntries(text.split(' ').map((entry) => [entry.slice(0, -1), entry.slice(-1)]));
const GREEK = pairs('alphaα betaβ gammaγ deltaδ epsilonϵ varepsilonε zetaζ etaη thetaθ varthetaϑ iotaι kappaκ lambdaλ muμ nuν xiξ piπ varpiϖ rhoρ varrhoϱ sigmaσ varsigmaς tauτ upsilonυ phiϕ varphiφ chiχ psiψ omegaω GammaΓ DeltaΔ ThetaΘ LambdaΛ XiΞ PiΠ SigmaΣ UpsilonΥ PhiΦ PsiΨ OmegaΩ');
const BINARY = pairs('times× cdot⋅ odot⊙ oplus⊕ otimes⊗ pm± cup∪ cap∩ circ∘ ast∗ setminus∖ land∧ wedge∧ lor∨ vee∨ bullet∙');
const RELATION = pairs('in∈ le≤ leq≤ ge≥ geq≥ approx≈ ne≠ neq≠ sim∼ simeq≃ cong≅ propto∝ equiv≡ to→ rightarrow→ longrightarrow→ leftarrow← gets← leftrightarrow↔ mapsto↦ Rightarrow⇒ implies⇒ Leftrightarrow⇔ iff⇔ mid| parallel∥ succ≻ prec≺ subset⊂ supset⊃ subseteq⊆ supseteq⊇ notin∉ perp⊥ ll≪ gg≫');
const PLAIN = pairs('top⊤ bot⊥ infty∞ partial∂ nabla∇ ldots… dots… cdots⋯ sum∑ prod∏ int∫ Vert∥ lVert∥ rVert∥ vert| lvert| rvert| ellℓ prime′ langle⟨ rangle⟩ lfloor⌊ rfloor⌋ lceil⌈ rceil⌉ lbrace{ rbrace} forall∀ exists∃ neg¬ lnot¬ dagger† star⋆ emptyset∅ varnothing∅ uparrow↑ downarrow↓ triangle△ blacksquare■');
const ACCENT = { hat: ['ˆ', '\u0302'], widehat: ['ˆ', '\u0302'], tilde: ['˜', '\u0303'], widetilde: ['˜', '\u0303'], bar: ['ˉ', '\u0304'], overline: ['ˉ', '\u0304'], dot: ['˙', '\u0307'] };
// As KaTeX has them: how far the top of a slanted letter leans to the right, and how much higher than an x a letter is.
const SKEW = table('dfJ:17 A:14 Iξψ:11 BCEFGMNOPQRSTXZlpqtwβεζθρςφϑϕϱ:8 DHKceorsyzδηιχϵ:6 LUguvxαμντυ:3');
const higher = (text) => /[A-ZΑ-Ωbdfhklβδζθλξψϑϕ]/.test(text) ? .26 : /[ijt\d]/.test(text) ? .21 : 0;
const TYPED = { '-': '−', '*': '∗', '·': '⋅', '‖': '∥' };
const FACE = { text: 'rm', mathrm: 'rm', operatorname: 'rm', textrm: 'rm', mathsf: 'rm', mathtt: 'rm', mathbf: 'bf', boldsymbol: 'bf', bm: 'bf', textbf: 'bf', mathcal: 'cal', mathbb: 'bb', mathit: 'it', textit: 'it' };
const SPACE = { ',': .17, ':': .22, ';': .28, ' ': .25, quad: 1, qquad: 2, '!': 0 };
// What only sizes or places a sign says nothing here.
const SILENT = new Set('left right middle big Big bigg Bigg bigl bigr Bigl Bigr biggl biggr limits nolimits displaystyle textstyle scriptstyle'.split(' '));
const NAMES = new Set('arg max min sup inf lim limsup liminf log ln lg exp sin cos tan sinh cosh tanh det dim deg gcd ker hom Pr'.split(' '));
const PART = new Set(['frac', 'dfrac', 'tfrac', 'sqrt']);
/** The first command of a text's formulas that a figure cannot set. */
export const unset = (value) => (String(value).match(/\$[^$\n]+\$/g) ?? []).flatMap((formula) => [...formula.matchAll(/\\([a-zA-Z]+)/g)].map((m) => m[1]))
  .find((name) => ![GREEK, BINARY, RELATION, PLAIN, ACCENT, FACE, SPACE].some((known) => Object.hasOwn(known, name)) && ![SILENT, NAMES, PART].some((known) => known.has(name)));

/** The runs of a TeX formula. As in TeX, its spaces come from the signs, not from what was typed. */
export function formula(source) {
  const runs = [];
  // `pen` moves back or on to where the next letters stand, `gap` is the space a sign asks for.
  let src = source, i = 0, pen = 0, gap = 0, before = 'open', mark = '';
  const add = (t, face, s, y, kind = '') => {
    if (s === 1) {
      if (kind === 'binary' && /open|binary|relation/.test(before)) kind = '';
      gap = Math.max(kind === 'open' && before === 'name' ? 0 : gap, kind === 'relation' ? .28 : kind === 'binary' ? .22 : kind === 'name' && !/open|binary|relation/.test(before) ? .17 : 0);
      before = kind;
    }
    const last = runs.at(-1);
    if (mark !== '_' && bearer(last)?.face !== face) pen += lean(bearer(last));
    if (last && !gap && !pen && !mark && !last.closed && last.face === face && last.s === s && last.y === y) last.t += t;
    else runs.push({ t, face, s, y, dx: pen + (s === 1 ? gap : 0), mark });
    mark = ''; pen = 0;
    if (s === 1) gap = kind === 'relation' ? .28 : kind === 'binary' ? .22 : kind === 'comma' || kind === 'name' ? .17 : 0;
  };
  const command = () => { const [all, name] = /^\\([a-zA-Z]+|[^]?)/.exec(src.slice(i)); i += all.length; return name; };
  const group = () => {
    while (src[i] === ' ') i++;
    if (src[i] === '\\') { const name = command(); return '\\' + name + (name in FACE || name in ACCENT ? '{' + group() + '}' : ''); }
    if (src[i] !== '{') return src[i++] ?? '';
    const from = ++i;
    for (let depth = 1; i < src.length; i++) {
      if (src[i] === '{') depth++;
      else if (src[i] === '}' && !--depth) return src.slice(from, i++);
    }
    return src.slice(from);
  };
  const inside = (text, s, y, face) => { const outer = [src, i]; src = text; i = 0; walk(s, y, face); [src, i] = outer; };
  const scripts = (s, y, face) => {
    const found = {};
    while (/[_^']/.test(src[i] ?? '')) { const sign = src[i++]; if (sign === "'") found['^'] = (found['^'] ?? '') + '′'; else found[sign] = (found[sign] ?? '') + group(); }
    // An upper script starts over the lower one. What follows starts after the longer of the two.
    let start = pen, low = 0;
    for (const [sign, drop] of [['_', .19], ['^', -.38]]) {
      if (found[sign] === undefined) continue;
      const from = runs.length;
      pen = start; mark = found[sign][0] === '′' ? '' : sign;
      inside(found[sign], s * .7, y + drop * s * FORMULA, face);
      const wide = runsWidth(runs.slice(from)) - start;
      pen = Math.max(0, low - wide);
      low = wide; start = -wide;
    }
  };
  function walk(s, y, face) {
    while (i < src.length) {
      const c = src[i];
      if (/[_^']/.test(c)) scripts(s, y, face);
      else if (c === '\\') {
        const name = command();
        if (name in GREEK) add(GREEK[name], face ?? (/^[A-Z]/.test(name) ? 'rm' : 'it'), s, y);
        else if (name in BINARY) add(BINARY[name], 'rm', s, y, 'binary');
        else if (name in RELATION) add(RELATION[name], 'rm', s, y, 'relation');
        else if (name in PLAIN) add(PLAIN[name], 'rm', s, y);
        else if (name in SPACE) gap += SPACE[name];
        else if (SILENT.has(name)) continue;
        else if (name in FACE) inside(group(), s, y, FACE[name]);
        else if (name in ACCENT) {
          const from = runs.length, [sign, combining] = ACCENT[name], em = s * FORMULA;
          // Its letters are runs of their own, whatever stands before them.
          if (from) runs.at(-1).closed = true;
          inside(group(), s, y, face);
          const base = runs.slice(from), said = base.map((run) => run.t).join('');
          const half = (runsWidth(base) - (base[0]?.dx ?? 0)) / 2, own = letter(sign, 'rm') * em / 2;
          const skew = said.length === 1 ? ({ it: SKEW[said] ?? 0, cal: .11 }[base[0].face] ?? 0) * em : 0;
          runs.push({ t: sign, face: 'rm', s, y: y - higher(said) * em, dx: skew - half - own, mark: '', closed: true, combining, over: base.at(-1) });
          pen = half - own - skew;
        } else if (name === 'frac' || name === 'dfrac' || name === 'tfrac') {
          const part = () => { const g = group(); return /[+\-=]/.test(g) ? '(' + g + ')' : g; };
          inside(part() + '/' + part(), s, y, face);
        } else if (name === 'sqrt') { const g = group(); add('√', 'rm', s, y); inside(/^.$|^[^+\-\s]*$/.test(g) ? g : '(' + g + ')', s, y, face); }
        else add(name === '|' ? '∥' : name, 'rm', s, y, name.length > 1 ? 'name' : '');
      } else {
        i++;
        if (c === '{' || c === '}' || (c === ' ' && face !== 'rm')) continue;
        if (/[-+*±×·⋅⊙⊕⊗]/.test(c)) add(TYPED[c] ?? c, 'rm', s, y, 'binary');
        else if (/[=<>≤≥≈≠∈→←]/.test(c)) add(c, 'rm', s, y, 'relation');
        else if (/[,;]/.test(c)) add(c, 'rm', s, y, 'comma');
        else add(TYPED[c] ?? c, /[\u1100-\u11ff\u2e80-\uffdc]/.test(c) ? 'sans' : /[A-Za-zα-ωϑϕϖϱϵ]/.test(c) ? face ?? 'it' : face === 'bf' ? 'bf' : 'rm', s, y, /[([]/.test(c) ? 'open' : '');
      }
    }
  }
  walk(1, 0);
  // What follows the formula starts after all of it: a lower script may reach further than the upper one.
  if (pen && runs.length) runs.at(-1).end = pen;
  return runs;
}

/** The words of a text. A formula stays one word, and words round an equals sign or an operator hold together. */
function wordsOf(value, face) {
  const words = [];
  let space = 0, open = false;
  const put = (runs) => { if (open && !space) words.at(-1).runs.push(...runs); else words.push({ runs, space }); space = 0; open = true; };
  for (const part of String(value).split(/(\$[^$\n]+\$|\*\*[^*\n]+\*\*|\n)/)) {
    if (!part) continue;
    if (part === '\n') { words.push('\n'); space = 0; open = false; } else if (/^\$.+\$$/.test(part)) put(formula(part.slice(1, -1)));
    else {
      const strong = /^\*\*.+\*\*$/.test(part);
      // A line may also break between two Chinese or Japanese letters, which no space parts.
      (strong ? part.slice(2, -2) : part).split(/( +|(?<=[\u3040-\u30ff\u4e00-\u9fff])(?=[\u3040-\u30ff\u4e00-\u9fff]))/).forEach((piece, n) => {
        if (n % 2) { if (piece) space = letter(' ', 'sans'); else open = false; } else if (piece) put([{ t: piece, face: strong ? 'strong' : face, s: 1, y: 0, dx: 0, mark: '' }]);
      });
    }
  }
  const units = [];
  let glue = false;
  for (const word of words) {
    if (word === '\n') { units.push(word); glue = false; continue; }
    const sign = word.runs.length === 1 && /^[=+−×·÷<>≤≥≈→\-/]$/.test(word.runs[0].t);
    if ((sign || glue) && Array.isArray(units.at(-1))) units.at(-1).push(word); else units.push([word]);
    glue = sign;
  }
  return units;
}

const LEAD = 1.28;
const lineWidth = (line) => line.reduce((w, word, k) => w + (k ? word.space : 0) + runsWidth(word.runs), 0);
/** A text set at a size, on as many lines as `max` asks for. `balance` makes the lines of a label alike. */
export function setText(value, size, { max = Infinity, face = 'sans', balance = false } = {}) {
  const units = wordsOf(value, face);
  const lay = (limit) => {
    const lines = [[]];
    let w = 0;
    const place = (words) => {
      const wide = lineWidth(words) * size, space = words[0].space * size;
      if (lines.at(-1).length && w + space + wide > limit + .01) { if (words.length > 1 && wide > limit) return words.forEach((word) => place([word])); lines.push([]); w = 0; }
      if (words.length > 1 && !lines.at(-1).length && wide > limit) return words.forEach((word) => place([word]));
      w += (lines.at(-1).length ? space : 0) + wide;
      lines.at(-1).push(...words);
    };
    for (const unit of units) if (unit === '\n') { lines.push([]); w = 0; } else place(unit);
    return lines;
  };
  const width = (lines) => Math.max(0, ...lines.map((line) => lineWidth(line) * size));
  let lines = lay(max);
  if (balance && lines.length > 1 && !units.includes('\n')) {
    let low = 0, high = max;
    for (let k = 0; k < 9; k++) { const mid = (low + high) / 2, next = lay(mid); if (next.length <= lines.length && width(next) <= mid + .01) high = mid; else low = mid; }
    lines = lay(high);
  }
  // Lower scripts of the last line reach below it. What stands under a formula keeps clear of them.
  const drop = Math.max(0, ...lines.at(-1).flatMap((word) => word.runs.map((run) => run.y > 0 ? run.y + .25 * scale(run) - .23 : 0))) * size;
  return { size, lines, drop, w: width(lines), h: size * (1.18 + (lines.length - 1) * LEAD) };
}

const SERIF = "'STIX Two Text','Times New Roman',Times,serif";
const STYLE = {
  sans: '', strong: ' font-weight="700"', mono: " font-family=\"'JetBrains Mono',Menlo,Consolas,monospace\"",
  it: ` font-family="KaTeX_Math,${SERIF}" font-style="italic"`, rm: ` font-family="KaTeX_Main,KaTeX_Size1,${SERIF}"`,
  bf: ` font-family="KaTeX_Main,${SERIF}" font-weight="700"`,
  cal: " font-family=\"KaTeX_Caligraphic,'Apple Chancery','Snell Roundhand','Monotype Corsiva','Lucida Calligraphy',Z003,cursive\"",
  bb: ` font-family="KaTeX_AMS,${SERIF}"`,
};
/** Draws a set text with its first line starting at `top`. `strong` colours the words between ** marks, `muted` greys all but formulas. */
export function textSvg(text, x, top, { anchor = 'middle', fill = INK, weight = 400, strong, muted } = {}) {
  const colour = muted ? MUTED : fill;
  return text.lines.map((line, k) => {
    const runs = [];
    line.forEach((word, n) => word.runs.forEach((run, j) => {
      const last = runs.at(-1), space = n && !j && word.space;
      // A word that ends a formula as its script stands lower or higher than the words behind it.
      const level = last?.y === run.y;
      if (level && last.face === run.face && !isFormula(run.face)) last.t += (space ? ' ' : '') + run.t;
      else if (space && level && !isFormula(last.face)) { last.t += ' '; runs.push({ ...run }); } else runs.push(space && !isFormula(run.face) ? { ...run, t: ' ' + run.t } : { ...run, dx: run.dx + (space || 0) });
    }));
    let y = 0;
    const body = runs.map((run, n) => {
      const dy = (run.y - y) * text.size, formula = isFormula(run.face);
      y = run.y;
      const prior = bearer(runs[n - 1]), move = run.dx + (n && run.y === prior.y && !isFormula(run.face) ? lean(prior) : 0) + (runs[n - 1]?.end ?? 0), paint = run.face === 'strong' && strong ? strong : formula && muted ? INK : '';
      const attrs = (move ? ` dx="${number(move * text.size)}"` : '') + (dy ? ` dy="${number(dy)}"` : '') + (scale(run) !== 1 ? ` font-size="${number(text.size * scale(run))}"` : '') +
        STYLE[run.face] + (paint ? ` fill="${paint}"` : '');
      return attrs ? `<tspan${attrs}>${escape(run.t)}</tspan>` : escape(run.t);
    }).join('');
    return `<text x="${number(x)}" y="${number(top + text.size * (.95 + k * LEAD))}" text-anchor="${anchor}" font-size="${text.size}" fill="${colour}"${weight !== 400 ? ` font-weight="${weight}"` : ''} xml:space="preserve">${body}</text>`;
  }).join('');
}

/** What a label says in plain letters, for a menu or a screen reader. */
export const plainText = (value) => wordsOf(value, 'sans').flat().map((word) => word === '\n' ? ' '
  : (word.space ? ' ' : '') + word.runs.map((run) => run.combining ?? run.mark + run.t).join('')).join('').trim();
