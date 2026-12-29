// Teste do backup/restauração do progresso (assets/binah-app.js).
// Roda o script num contexto isolado com stubs mínimos de navegador.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert';

const src = readFileSync(new URL('../assets/binah-app.js', import.meta.url), 'utf8');

function loadApp(store) {
  const sandbox = {
    console,
    localStorage: {
      getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
    },
    document: {
      currentScript: null,
      readyState: 'loading',
      addEventListener: () => {},
      querySelectorAll: () => [],
      createElement: () => ({ setAttribute() {}, appendChild() {} }),
      body: { appendChild() {} },
    },
    navigator: {},
    Blob: class {},
    URL: { createObjectURL: () => '', revokeObjectURL: () => {} },
  };
  sandbox.window = sandbox;
  sandbox.window.addEventListener = () => {};
  sandbox.setTimeout = setTimeout;
  vm.createContext(sandbox);
  vm.runInContext(src, sandbox);
  return sandbox.window.BinahApp;
}

const today = new Date();
const pad = (n) => String(n).padStart(2, '0');
const todayKey = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;

// 1) studiedToday lê a chave v4 (regressão: antes lia só a v3)
let app = loadApp({
  'binah-progress-v4': JSON.stringify({ done: { 'licao-a.html': todayKey } }),
});
assert.equal(app.studiedToday(), true, 'estudou hoje na v4');
app = loadApp({ 'binah-progress-v4': JSON.stringify({ done: {}, activity: { [todayKey]: { reviews: 1 } } }) });
assert.equal(app.studiedToday(), true, 'revisão hoje conta como estudo');
app = loadApp({ 'binah-progress-v4': JSON.stringify({ done: { 'licao-a.html': '2020-01-01' } }) });
assert.equal(app.studiedToday(), false, 'estudo antigo não conta');

// 2) Exportar -> importar preserva o progresso real
const progress = {
  done: { 'licao-a.html': todayKey, 'licao-b.html': null },
  bonus: 40, hearts: 3, heartsAt: 123, chests: { m1: true },
  mistakes: [], quiz: {}, sound: true, xpLog: [{ at: 1, xp: 20 }],
  gems: 17, missions: {}, srs: {}, freezes: 1, frozenDays: {},
  dailyGoal: 30, activity: {},
};
app = loadApp({ 'binah-progress-v4': JSON.stringify(progress) });
const backup = app.buildBackup();
assert.equal(backup.app, 'binah');
assert.equal(backup.backupVersion, 1);
const parsed = app.parseBackup(JSON.stringify(backup));
assert.ok(parsed, 'backup exportado é importável');
assert.deepEqual(Object.keys(parsed.progress.done).sort(), ['licao-a.html', 'licao-b.html']);
assert.equal(parsed.progress.gems, 17);
assert.equal(parsed.progress.dailyGoal, 30);

// 3) Arquivos inválidos ou adulterados são recusados/limpos
assert.equal(app.parseBackup('não é json'), null);
assert.equal(app.parseBackup(JSON.stringify({ app: 'outro', backupVersion: 1, progress: { done: {} } })), null);
assert.equal(app.parseBackup(JSON.stringify({ app: 'binah', backupVersion: 99, progress: { done: {} } })), null);
assert.equal(app.parseBackup(JSON.stringify({ app: 'binah', backupVersion: 1, progress: {} })), null);
const evil = app.parseBackup(JSON.stringify({
  app: 'binah', backupVersion: 1,
  progress: {
    done: { '__proto__': todayKey, 'licao-a.html': 'data-invalida', 'licao-b.html': todayKey },
    gems: 999999999, hearts: 99, xpLog: [{ at: 'x', xp: 5 }, { at: 2, xp: 5 }],
    extra: 'campo desconhecido',
  },
}));
assert.ok(evil);
assert.deepEqual(Object.keys(evil.progress.done), ['licao-b.html'], 'chaves perigosas e datas inválidas fora');
assert.equal(evil.progress.gems, 100000, 'gemas limitadas');
assert.equal(evil.progress.hearts, 5, 'corações limitados');
assert.equal(evil.progress.xpLog.length, 1, 'xpLog inválido fora');
assert.equal('extra' in evil.progress, false, 'campo desconhecido fora');
assert.equal({}.polluted, undefined, 'sem poluição de protótipo');

console.log('OK: backup exporta/importa, valida arquivo e studiedToday lê a v4.');
