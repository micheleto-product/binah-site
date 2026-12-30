// Busca + trilhas: chaves normalizadas ('1' x '01'), busca sem acento e fases bloqueadas.
import { readFileSync } from 'node:fs';
const js = readFileSync(new URL('../assets/binah-progress.js', import.meta.url), 'utf8');
const home = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const trails = readFileSync(new URL('../roots/trilhas/trilhas.html', import.meta.url), 'utf8');
const sw = readFileSync(new URL('../service-worker.js', import.meta.url), 'utf8');

const LESSONS = eval(js.match(/var LESSONS=(\[.*?\]);/s)[1]);
const TRAILS = eval('('+js.match(/var TRAILS=(\{.*?\});/s)[1]+')');
const WORDS = eval(js.match(/var WORDS=(\[.*?\]);/s)[1]);
if (LESSONS.length !== 52) throw new Error('esperava 52 lições, veio ' + LESSONS.length);

// Regressão: toda lição tem nome de trilha (antes TRAILS['1'] era undefined).
for (const l of LESSONS) if (!TRAILS[l.tr]) throw new Error('trilha sem nome para tr=' + l.tr);
if (!js.includes('function trailId(tr)')) throw new Error('trailId ausente');
if (!js.includes('trailId(l.tr)===id')) throw new Error('trailStats não normaliza a chave');

// Contagem por trilha, inclusive com a chave antiga '02' das páginas.
const counts = {};
for (const l of LESSONS) counts[l.tr] = (counts[l.tr] || 0) + 1;
const expected = { '1': 18, '2': 14, '3': 8, '4': 9, '5': 3 };
for (const k of Object.keys(expected)) if (counts[k] !== expected[k]) throw new Error('trilha ' + k + ': ' + counts[k] + ' != ' + expected[k]);

// Busca sem acento encontra lição e termo do glossário.
const norm = x => String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const find = q => LESSONS.filter(l => norm(l.t).includes(norm(q)) || norm(TRAILS[l.tr]).includes(norm(q)));
if (!find('shabat').some(l => l.t === 'Shabat')) throw new Error('busca shabat falhou');
if (!find('tora').length) throw new Error('busca tora (sem acento) falhou');
if (!find('holocausto').some(l => l.t === 'Holocausto')) throw new Error('busca holocausto falhou');
if (!WORDS.some(w => norm(w[0]).includes('mezuza'))) throw new Error('glossário mezuzá não achado sem acento');
if (!js.includes("l.state==='locked'")) throw new Error('busca não trata fase bloqueada');
if (!home.includes('data-binah-search')) throw new Error('placeholder de busca ausente na home');
if (!trails.includes('data-binah-search')) throw new Error('placeholder de busca ausente em Trilhas');
if (!/binah-pwa-v\d+/.test(sw)) throw new Error('SW sem versão binah-pwa-vN');
console.log('test-search OK: 52 lições com trilha nomeada, contagens 18/14/8/9/3, busca sem acento + SW versionado');
