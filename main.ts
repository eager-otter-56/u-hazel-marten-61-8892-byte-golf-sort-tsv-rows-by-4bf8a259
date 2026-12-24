import fs from 'fs';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outputDir, { recursive: true });
const names = fs.readdirSync(inputDir).filter((n) => !n.startsWith('.'));
const lines = names.map((n) => fs.readFileSync(`${inputDir}/${n}`, 'utf8'));
for (const content of lines) {
  const rows = content
    .replace(/\r\n/g, '\n')
    .split('\n')
    .filter((r) => r.length > 0);
  const key = (row: string) => (row.split('\t').length > 1 ? row.split('\t')[1] : '');
  const decorated = rows.map((r, i) => [r, key(r).replace(/\d+/g, m => m.replace(/^0+/, '').padStart(100, '0')), i] as [string, string, number]);
  decorated.sort((a, b) => (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : a[2] - b[2]));
  const out = decorated.map((d) => d[0]).join('\n') + '\n';
  const base = names[lines.indexOf(content)];
  fs.writeFileSync(`${outputDir}/${base.replace(/\.in$/, '.out')}`, out);
}
