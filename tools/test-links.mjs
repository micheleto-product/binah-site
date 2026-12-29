// Auditoria de links internos: todo href/src local precisa existir.
// Protege as 52 lições e as páginas principais de link quebrado.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const broken = [];
let checked = 0;

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (entry.name.endsWith('.html')) checkFile(path);
  }
}
function checkFile(path) {
  const html = readFileSync(path, 'utf8');
  for (const match of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    const raw = match[1].trim();
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(raw)) continue;
    const clean = decodeURIComponent(raw.split('?')[0].split('#')[0]);
    if (!clean) continue;
    checked++;
    if (!existsSync(normalize(join(dirname(path), clean)))) {
      broken.push(`${path.slice(root.length)} -> ${raw}`);
    }
  }
}
walk(root);
console.log(`links internos checados: ${checked}`);
if (broken.length) {
  console.error(`QUEBRADOS (${broken.length}):\n` + broken.join('\n'));
  process.exit(1);
}
console.log('OK: nenhum link interno quebrado.');
