/* Garante que nenhum ícone referenciado quebre a instalação do PWA:
   - todo ícone do manifest existe no repositório;
   - o PRECACHE principal do service worker só lista arquivos existentes
     (o addAll é atômico: um 404 derruba a instalação inteira);
   - os PNGs ficam no PRECACHE_OPTIONAL, com falha tolerada. */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
let failures = 0;
const check = (ok, label) => {
  console.log(`${ok ? 'ok' : 'FALHOU'} - ${label}`);
  if (!ok) failures += 1;
};

const manifest = JSON.parse(readFileSync(join(root, 'manifest.webmanifest'), 'utf8'));
for (const icon of manifest.icons) {
  check(existsSync(join(root, icon.src)), `manifest: ${icon.src} existe`);
}
check(
  manifest.icons.some((i) => i.type === 'image/svg+xml'),
  'manifest: tem ícone SVG (publicável como texto)'
);

const sw = readFileSync(join(root, 'service-worker.js'), 'utf8');
const listOf = (name) => {
  const block = sw.match(new RegExp(`var ${name} = \\[([\\s\\S]*?)\\];`));
  return block ? [...block[1].matchAll(/'(\.\/[^']*)'/g)].map((m) => m[1]) : [];
};
for (const url of listOf('PRECACHE')) {
  const path = url === './' ? 'index.html' : url.slice(2);
  check(existsSync(join(root, path)), `precache principal: ${url} existe`);
}
check(
  !listOf('PRECACHE').some((u) => u.endsWith('.png')),
  'precache principal: nenhum PNG (404 não derruba a instalação)'
);
check(listOf('PRECACHE_OPTIONAL').length === 4, 'precache opcional: 4 PNGs tolerados');
check(/cache\.add\(url\)\.catch/.test(sw), 'instalação tolera falha nos opcionais');

if (failures) {
  console.error(`\n${failures} falha(s)`);
  process.exit(1);
}
console.log('\nTodos os ícones e o precache estão consistentes.');
