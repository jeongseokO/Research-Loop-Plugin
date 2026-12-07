import { readFile, writeFile } from 'node:fs/promises';
import { architectureFigure } from './architecture.mjs';

const [input, output] = process.argv.slice(2);
try {
  if (!input || !output) throw new Error('Usage: node render-architecture.mjs SOURCE.json OUTPUT.svg');
  const figure = architectureFigure(await readFile(input, 'utf8'));
  await writeFile(output, figure.svg, { flag: 'wx' });
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
