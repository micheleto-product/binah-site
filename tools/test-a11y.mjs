// Garante as preferências de acessibilidade: validação dos valores,
// aplicação no <html> e botões no cartão de preferências.
// Uso: node tools/test-a11y.mjs  (a partir da raiz do site)
import { readFileSync } from 'node:fs';
const progress = readFileSync('assets/binah-progress.js', 'utf8');
const app = readFileSync('assets/binah-app.js', 'utf8');
const sw = readFileSync('service-worker.js', 'utf8');
const errors = [];

// Extrai e executa a11yPrefs/applyA11y com DOM e localStorage falsos.
const block = progress.match(/function a11yPrefs\(\)[\s\S]*?\napplyA11y\(\);/);
if (!block) errors.push('bloco de acessibilidade não encontrado no binah-progress.js');
else {
  const run = (stored) => {
    const attrs = {};
    const document = {
      documentElement: { setAttribute: (k, v) => { attrs[k] = v; }, appendChild() {} },
      head: { appendChild() {} },
      getElementById: () => null,
      createElement: () => ({})
    };
    const localStorage = { getItem: () => stored };
    new Function('document', 'localStorage', block[0])(document, localStorage);
    return attrs;
  };
  let a = run(null);
  if (a['data-binah-font'] !== '100' || a['data-binah-contrast'] !== '0') errors.push('padrão sem prefs errado: ' + JSON.stringify(a));
  a = run(JSON.stringify({ accessibility: { font: 125, contrast: true, motion: true } }));
  if (a['data-binah-font'] !== '125' || a['data-binah-contrast'] !== '1' || a['data-binah-motion'] !== 'reduce')
    errors.push('prefs válidas não aplicadas: ' + JSON.stringify(a));
  a = run(JSON.stringify({ accessibility: { font: 999, contrast: 'x' } }));
  if (a['data-binah-font'] !== '100') errors.push('fonte inválida não caiu para 100: ' + JSON.stringify(a));
  a = run('{quebrado');
  if (a['data-binah-font'] !== '100') errors.push('JSON quebrado não caiu para padrão');
}
for (const needle of ['accessibility: { font: 100', 'Acessibilidade e leitura', 'aria-pressed', 'applyA11yNow'])
  if (!app.includes(needle)) errors.push('binah-app.js sem: ' + needle);
if (!/binah-pwa-v(7|[89]|\d{2,})/.test(sw)) errors.push('service worker abaixo de v7');
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('OK: acessibilidade valida, aplica e tem botões (fonte 100/112/125, contraste, movimento).');
