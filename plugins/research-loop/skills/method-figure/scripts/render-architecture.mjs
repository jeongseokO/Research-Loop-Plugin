import { readFile, writeFile } from 'node:fs/promises';
import { architectureFigure } from './architecture.mjs';
import { outlined } from './flow-outline.mjs';

const [input, output, option, width, ...extra] = process.argv.slice(2);
try {
  if (!input || !output || (option !== undefined && (option !== '--width-mm' || !width || extra.length))) {
    throw new Error('Usage: node render-architecture.mjs SOURCE.json OUTPUT.svg [--width-mm 85]');
  }
  const figure = architectureFigure(await readFile(input, 'utf8'), false, width === undefined ? undefined : Number(width));
  if (figure.authorIssue) console.warn(figure.authorIssue);
  await writeFile(output, outlined(figure.svg), { flag: 'wx' });
  if (figure.minFontPt < 6) console.warn(`Smallest label is ${figure.minFontPt.toFixed(2)} pt at ${figure.widthMm} mm. Widen or split the figure.`);
  if (figure.heightMm > 235) console.warn(`Figure height is ${figure.heightMm.toFixed(1)} mm. Split the figure before placing it.`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
