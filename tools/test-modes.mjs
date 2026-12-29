// Garante os 6 modos de quiz: distribuição pelas 52 lições e glossário de pares sem duplicados.
// Uso: node tools/test-modes.mjs  (a partir da raiz do site)
import { readFileSync } from 'node:fs';
const src = readFileSync('assets/binah-progress.js', 'utf8');
const errors = [];
if (!src.includes('mode=idx%6')) errors.push('modo não é idx%6');
const pairsBlock = (src.match(/var WORDS=\[(.*?)\];/s) || [])[1]; // PAIRS=WORDS (glossário único)
if (!pairsBlock) errors.push('WORDS não encontrado');
if (!src.includes('var PAIRS=WORDS;')) errors.push('PAIRS não reusa WORDS');
const pairs = [...(pairsBlock || '').matchAll(/\['([^']+)','([^']+)'\]/g)].map(m => [m[1], m[2]]);
if (pairs.length < 21) errors.push(`glossário curto demais: ${pairs.length} pares`);
const terms = new Set(pairs.map(p => p[0])), meanings = new Set(pairs.map(p => p[1]));
if (terms.size !== pairs.length) errors.push('termos duplicados no glossário');
if (meanings.size !== pairs.length) errors.push('significados duplicados no glossário');
// cada lição em modo pares recebe 3 pares distintos (rotação start=idx*3)
for (let idx = 0; idx < 52; idx++) {
  if (idx % 6 !== 5) continue;
  const start = (idx * 3) % pairs.length;
  const got = [0, 1, 2].map(i => pairs[(start + i) % pairs.length][0]);
  if (new Set(got).size !== 3) errors.push(`lição ${idx}: pares repetidos ${got}`);
}
const counts = [0, 0, 0, 0, 0, 0];
for (let i = 0; i < 52; i++) counts[i % 6]++;
console.log('modos por lição (escolha,V/F,escuta,completar,ordenar,pares):', counts.join(','));
console.log(`glossário de pares: ${pairs.length} termos únicos`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('OK: 6 modos distribuídos e pares sem duplicados.');
