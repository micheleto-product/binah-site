// Garante que todo quiz das 52 lições é vencível: data-correct aponta para uma opção real.
// Uso: node tools/test-quiz.mjs  (a partir da raiz do site)
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const files = walk('roots').filter((f) => f.endsWith('.html'));
let quizzes = 0;
const errors = [];
for (const f of files) {
  const t = readFileSync(f, 'utf8');
  if (!t.includes('id="quizForm"')) continue;
  quizzes++;
  const correct = (t.match(/id="quizForm"[^>]*data-correct="([^"]+)"/) || [])[1];
  const success = (t.match(/id="quizForm"[^>]*data-success="([^"]+)"/) || [])[1];
  const values = [...t.matchAll(/<input type="radio" name="quiz" value="([^"]+)"/g)].map((m) => m[1]);
  if (!correct) errors.push(`${f}: sem data-correct (quiz impossível de acertar)`);
  else if (!values.includes(correct)) errors.push(`${f}: data-correct=${correct} não é uma opção (${values.join(',')})`);
  if (!success) errors.push(`${f}: sem data-success`);
  if (values.length < 2) errors.push(`${f}: menos de 2 opções`);
}
console.log(`quizzes encontrados: ${quizzes}`);
if (quizzes !== 52) errors.push(`esperado 52 quizzes, achei ${quizzes}`);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('OK: 52/52 quizzes vencíveis, com resposta e mensagem de acerto.');
