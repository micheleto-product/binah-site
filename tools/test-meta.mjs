// Garante metadados de compartilhamento nas páginas principais e
// embaralhamento justo (Fisher-Yates) no quiz, sem sort viesado.
// Uso: node tools/test-meta.mjs  (a partir da raiz do site)
import { readFileSync } from 'node:fs';

const pages = [
  'index.html',
  'roots/trilhas/trilhas.html',
  'roots/biblioteca/biblioteca.html',
  'roots/painel/dashboard.html',
  'privacidade.html',
  'termos.html',
];
const errors = [];
for (const f of pages) {
  const t = readFileSync(f, 'utf8');
  for (const needle of [
    'name="description"',
    'rel="canonical"',
    'property="og:title"',
    'property="og:description"',
    'property="og:url"',
    'property="og:image"',
    'name="twitter:card"',
  ]) {
    if (!t.includes(needle)) errors.push(`${f}: falta ${needle}`);
  }
  const ogUrl = (t.match(/property="og:url" content="([^"]+)"/) || [])[1];
  if (!ogUrl || !ogUrl.startsWith('https://micheleto-product.github.io/binah-site/')) {
    errors.push(`${f}: og:url inválida (${ogUrl})`);
  }
}

const js = readFileSync('assets/binah-progress.js', 'utf8');
if (!js.includes('function shuffle(')) errors.push('binah-progress.js: sem helper shuffle');
if (js.includes('Math.random()-.5')) errors.push('binah-progress.js: ainda tem sort viesado com Math.random()-.5');
const uses = (js.match(/shuffle\(/g) || []).length;
if (uses < 4) errors.push(`binah-progress.js: shuffle usado ${uses}x (esperado definição + 3 usos)`);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${pages.length} páginas com description/OG/Twitter/canonical e quiz com embaralhamento justo.`);
