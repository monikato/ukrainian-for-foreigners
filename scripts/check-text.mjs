// Checks the project text rules in source files: no em dash, no Latin accented vowels inside
// Cyrillic words, one apostrophe ʼ (U+02BC) in Ukrainian words. Run: npm run check:text
import fs from 'node:fs';
import path from 'node:path';
const files = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) walk(p); else if (/\.(astro|ts|md)$/.test(e.name)) files.push(p);
});
walk('src');
const rules = [
  [/—/g, 'em dash: use an en dash – with spaces'],
  [/[а-яіїєґ][áéóúíý]|[áéóúíý][а-яіїєґ]/gi, 'Latin accented vowel inside a Cyrillic word: use the Cyrillic letter + U+0301'],
  [/[бвгґджзклмнпрстфхцчшщ]['’][яюєї]/gi, 'apostrophe in a Ukrainian word: use ʼ (U+02BC)'],
];
let bad = 0;
for (const f of files) {
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  lines.forEach((line, i) => {
    if (line.includes('check-text:ignore')) return;
    for (const [re, msg] of rules) for (const m of line.matchAll(re)) { bad++; console.log(`${f}:${i + 1}  ${msg}  «${m[0]}»`); }
  });
}
console.log(bad ? `\n${bad} problem(s)` : 'Text rules: OK');
process.exit(bad ? 1 : 0);
