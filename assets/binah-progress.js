// Binah: jogo de aprendizado guiado de judaísmo. Progresso real local, sem conta e sem números fictícios.
(function(){
'use strict';
var LESSONS=[{"p": "roots/trilhas/roots/01.trilha/roots/modulo-01/roots/o-que-e-judaismo.html", "t": "O que é Judaísmo", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-01/roots/quem-sao-os-judeus.html", "t": "Quem são os Judeus", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-01/roots/historia-do-povo-judeu.html", "t": "História do Povo Judeu", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-01/roots/correntes-do-judaismo.html", "t": "Correntes do Judaísmo", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-02/roots/tora.html", "t": "Torá", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-02/roots/tanach.html", "t": "Tanach", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-02/roots/talmud.html", "t": "Talmud", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-02/roots/comentarios-judaicos.html", "t": "Comentários Judaicos", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-03/roots/shabat/shabat.html", "t": "Shabat", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-03/roots/tefila/tefila-oracoes.html", "t": "Tefilá (Orações)", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-03/roots/kashrut/kashrut.html", "t": "Kashrut", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-03/roots/ciclo-da-vida-judaica/ciclo-da-vida-judaica.html", "t": "Ciclo da Vida Judaica", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/rosh-hashana/rosh-hashana.html", "t": "Rosh Hashaná", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/yom-kipur/yom-kipur.html", "t": "Yom Kipur", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/sucot/sucot.html", "t": "Sucot", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/chanuca/chanuca.html", "t": "Chanucá", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/purim/purim.html", "t": "Purim", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/pessach/pessach.html", "t": "Pessach", "tr": "1"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-01/roots/01-patriarcas/patriarcas.html", "t": "Patriarcas", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-01/roots/02-exodo/exodo.html", "t": "Êxodo", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-01/roots/03-reino-de-israel/reino-de-israel.html", "t": "Reino de Israel", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-01/roots/04-primeiro-templo/primeiro-templo.html", "t": "Primeiro Templo", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-02/roots/destruicao-do-templo/destruicao-do-templo.html", "t": "Destruição do Templo", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-02/roots/periodo-helenistico/periodo-helenistico.html", "t": "Período Helenístico", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-02/roots/retorno-do-exilio/retorno-do-exilio.html", "t": "Retorno do Exílio", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-03/comunidade-judaicas/comunidades-judaicas.html", "t": "Comunidades Judaicas", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-03/expulsoes/expulsoes.html", "t": "Expulsões", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-03/idade-media/idade-media.html", "t": "Idade Média", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-04/criacao-de-israel/criacao-de-israel.html", "t": "Criação de Israel", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-04/holocausto/holocausto.html", "t": "Holocausto", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-04/israel-contemporaneo/israel-contemporaneo.html", "t": "Israel Contemporâneo", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-04/sionismo/sionismo.html", "t": "Sionismo", "tr": "2"}, {"p": "roots/trilhas/roots/03.trilha/roots/modulo-01/roots/como-estudar/como-estudar.html", "t": "Como Estudar", "tr": "3"}, {"p": "roots/trilhas/roots/03.trilha/roots/modulo-01/roots/estrutura-da-tora/estrutura-da-tora.html", "t": "Estrutura da Torá", "tr": "3"}, {"p": "roots/trilhas/roots/03.trilha/roots/modulo-01/roots/o-que-e-a-tora/o-que-e-a-tora.html", "t": "O que é a Torá", "tr": "3"}, {"p": "roots/trilhas/roots/03.trilha/roots/modulo-02/roots/estudo-do-livro.html", "t": "Bereshit — Estudo do Livro", "tr": "3"}, {"p": "roots/trilhas/roots/03.trilha/roots/modulo-03/roots/shemot-estudo-do-livro.html", "t": "Shemot — Estudo do Livro", "tr": "3"}, {"p": "roots/trilhas/roots/03.trilha/roots/modulo-04/roots/vayikra-estudo-do-livro.html", "t": "Vayikra — Estudo do Livro", "tr": "3"}, {"p": "roots/trilhas/roots/03.trilha/roots/modulo-05/roots/bamidbar-estudo-do-livro.html", "t": "Bamidbar — Estudo do Livro", "tr": "3"}, {"p": "roots/trilhas/roots/03.trilha/roots/modulo-06/roots/estudo-do-livro.html", "t": "Devarim — Estudo do Livro", "tr": "3"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-01/roots/kipur/festas-yom-kipur.html", "t": "Yom Kipur — Festas Judaicas", "tr": "4"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-01/roots/rosh-hashana/festas-rosh-hashana.html", "t": "Rosh Hashaná — Festas Judaicas", "tr": "4"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-01/roots/sucot/festas-sucot.html", "t": "Sucot — Festas Judaicas", "tr": "4"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-02/roots/chanuca/chanuca.html", "t": "Chanucá — Festas Históricas", "tr": "4"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-02/roots/lag-baromer/lag-baomer.html", "t": "Lag BaOmer — Festas Históricas", "tr": "4"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-02/roots/purim/festas-purim.html", "t": "Purim — Festas Históricas", "tr": "4"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-03/roots/pessach/biblicas-pessach.html", "t": "Pessach — Festas Bíblicas", "tr": "4"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-03/roots/shavuot/biblicas-shavuot.html", "t": "Shavuot — Festas Bíblicas", "tr": "4"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-03/roots/sucot/biblicas-sucot.html", "t": "Sucot — Festas Bíblicas", "tr": "4"}, {"p": "roots/trilhas/roots/05.trilha/roots/modulo-01/roots/escrita/escrita.html", "t": "Escrita — Alef-Bet", "tr": "5"}, {"p": "roots/trilhas/roots/05.trilha/roots/modulo-01/roots/letras/letras.html", "t": "Letras — Alef-Bet", "tr": "5"}, {"p": "roots/trilhas/roots/05.trilha/roots/modulo-01/roots/sons/sons.html", "t": "Sons — Alef-Bet", "tr": "5"}];
var TRAILS={'1':'Introdução ao Judaísmo','2':'História Judaica','3':'Torá','4':'Festas Judaicas','5':'Hebraico Básico'};
/* LESSONS usa tr '1'..'5' e páginas antigas usam '01'..'05': normaliza sempre. */
function trailId(tr){var n=parseInt(tr,10);return isNaN(n)?String(tr):String(n);}
var XP=20,QUIZ_XP=5,CHEST_XP=30,MAX_HEARTS=5,REGEN_MS=30*60*1000;
var KEY='binah-progress-v4',OLD3='binah-progress-v3',OLD2='binah-progress-v2',OLD1='binah-progress-v1';
var LEVELS=[{n:1,name:'Curioso',xp:0},{n:2,name:'Explorador',xp:100},{n:3,name:'Estudante',xp:260},{n:4,name:'Leitor',xp:460},{n:5,name:'Conhecedor',xp:700},{n:6,name:'Sábio em formação',xp:1040}];
var LEAGUES=[{name:'Bronze',xp:0,icon:'◆'},{name:'Prata',xp:100,icon:'◆'},{name:'Ouro',xp:250,icon:'◆'},{name:'Safira',xp:450,icon:'◆'},{name:'Rubi',xp:700,icon:'◆'}];
/* Glossário único: alimenta o quiz de pares e a palavra do dia. */
var WORDS=[['Shabat','descanso semanal, de sexta ao pôr do sol até sábado'],['Torá','os cinco livros de Moisés'],['Tanach','a Bíblia hebraica'],['Talmud','comentários e debates dos sábios'],['Kashrut','leis alimentares judaicas'],['Tefilá','oração'],['Chanucá','festa das luzes, de oito noites'],['Pessach','festa da liberdade, a saída do Egito'],['Sucot','festa das cabanas'],['Purim','festa do livro de Ester'],['Rosh Hashaná','ano novo judaico'],['Yom Kipur','dia do perdão e do jejum'],['Shavuot','entrega da Torá no monte Sinai'],['Alef-Bet','alfabeto hebraico'],['Bereshit','Gênesis, primeiro livro da Torá'],['Shemot','Êxodo, segundo livro da Torá'],['Vayikra','Levítico, terceiro livro da Torá'],['Bamidbar','Números, quarto livro da Torá'],['Devarim','Deuteronômio, quinto livro da Torá'],['Menorá','candelabro de sete braços'],['Sinagoga','casa de oração e estudo'],['Rabino','mestre e guia da comunidade'],['Mezuzá','pergaminho com versos afixado na porta'],['Talit','manto de oração com franjas']];
var BASE='';var se=document.currentScript;
if(se&&se.getAttribute('src')){var src=se.getAttribute('src');BASE=src.slice(0,src.indexOf('assets/binah-progress.js'));}
/* Acessibilidade: preferências de leitura salvas neste aparelho
   (chave binah-app-v1, editadas no cartão de preferências do
   binah-app.js). Aplicadas aqui porque este script roda em todas
   as páginas, inclusive nas 52 lições. */
function a11yPrefs(){try{var a=(JSON.parse(localStorage.getItem('binah-app-v1'))||{}).accessibility||{};
return{font:[100,112,125].indexOf(a.font)>=0?a.font:100,contrast:!!a.contrast,motion:!!a.motion};}catch(e){return{font:100,contrast:false,motion:false};}}
function applyA11y(){var a=a11yPrefs(),root=document.documentElement;
root.setAttribute('data-binah-font',String(a.font));
root.setAttribute('data-binah-contrast',a.contrast?'1':'0');
root.setAttribute('data-binah-motion',a.motion?'reduce':'auto');
if(!document.getElementById('binah-a11y-style')){var st=document.createElement('style');st.id='binah-a11y-style';
st.textContent=':focus-visible{outline:3px solid #E8CF8F!important;outline-offset:2px}'
+'html[data-binah-font="112"] body{zoom:1.12}html[data-binah-font="125"] body{zoom:1.25}'
+'html[data-binah-motion="reduce"] *,html[data-binah-motion="reduce"] *::before,html[data-binah-motion="reduce"] *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}'
+'html[data-binah-contrast="1"] body{background:#000!important;color:#fff!important}'
+'html[data-binah-contrast="1"] :where(p,li,small,span,strong,h1,h2,h3,h4,h5,h6,td,th,label){color:#fff!important}'
+'html[data-binah-contrast="1"] a{color:#FFD75E!important;text-decoration:underline}'
+'html[data-binah-contrast="1"] button,html[data-binah-contrast="1"] input{outline:2px solid #FFD75E}';
(document.head||root).appendChild(st);}}
applyA11y();
function pad(n){return String(n).padStart(2,'0');}
/* Embaralhamento justo (Fisher-Yates): sort com Math.random é viesado e
   favorecia certas posições da resposta certa no quiz. */
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function dkey(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function fresh(done){return{done:done||{},bonus:0,hearts:MAX_HEARTS,heartsAt:Date.now(),chests:{},mistakes:[],quiz:{},sound:true,xpLog:[],gems:0,missions:{},srs:{},freezes:0,frozenDays:{},dailyGoal:20,activity:{}};}
function load(){try{var r=JSON.parse(localStorage.getItem(KEY));if(r&&r.done){r=Object.assign(fresh(),r);regen(r);return r;}
var o3=JSON.parse(localStorage.getItem(OLD3));if(o3&&o3.done){var m3=Object.assign(fresh(),o3);save(m3);return m3;}
var o2=JSON.parse(localStorage.getItem(OLD2));if(o2&&o2.done){var m=fresh(o2.done);save(m);return m;}
var o1=JSON.parse(localStorage.getItem(OLD1));if(Array.isArray(o1)){var done={};o1.forEach(function(p){done[p]=null;});var m1=fresh(done);save(m1);return m1;}}catch(e){}return fresh();}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){}}
function regen(s){if(s.hearts>=MAX_HEARTS){s.heartsAt=Date.now();return;}
var add=Math.floor((Date.now()-s.heartsAt)/REGEN_MS);
if(add>0){s.hearts=Math.min(MAX_HEARTS,s.hearts+add);s.heartsAt=s.hearts>=MAX_HEARTS?Date.now():s.heartsAt+add*REGEN_MS;save(s);}}
function isDone(s,p){return Object.prototype.hasOwnProperty.call(s.done,p);}
function moduleKey(l){var m=l.p.match(/(0\d\.trilha.*?modulo-\d+)/);return m?m[1]:l.p;}
function modules(){var seen={},out=[];LESSONS.forEach(function(l){var k=moduleKey(l);if(!seen[k]){seen[k]={key:k,tr:l.tr,lessons:[]};out.push(seen[k]);}seen[k].lessons.push(l);});return out;}
function streak(s){var days={};Object.keys(s.done).forEach(function(p){if(s.done[p])days[s.done[p]]=1;});Object.keys(s.activity||{}).forEach(function(d){days[d]=1;});Object.keys(s.frozenDays||{}).forEach(function(d){days[d]=1;});
var d=new Date();if(!days[dkey(d)])d.setDate(d.getDate()-1);var n=0;while(days[dkey(d)]){n++;d.setDate(d.getDate()-1);}return n;}
function levelFor(xp){var cur=LEVELS[0],next=null;for(var i=0;i<LEVELS.length;i++){if(xp>=LEVELS[i].xp)cur=LEVELS[i];else{next=LEVELS[i];break;}}
return{cur:cur,next:next,pct:next?Math.round((xp-cur.xp)/(next.xp-cur.xp)*100):100};}
function trailStats(s,tr){var id=trailId(tr);var all=LESSONS.filter(function(l){return trailId(l.tr)===id;});
var done=all.filter(function(l){return isDone(s,l.p);});
return{done:done.length,total:all.length,pct:all.length?Math.round(done.length/all.length*100):0};}
function weeklyXp(s){var cut=Date.now()-7*864e5;return s.xpLog.filter(function(e){return e.at>=cut;}).reduce(function(a,e){return a+e.xp;},0);}
function leagueFor(wx){var cur=LEAGUES[0],next=null;for(var i=0;i<LEAGUES.length;i++){if(wx>=LEAGUES[i].xp)cur=LEAGUES[i];else{next=LEAGUES[i];break;}}return{cur:cur,next:next,weekly:wx};}
function achievements(s,xp){var done=LESSONS.filter(function(l){return isDone(s,l.p);}).length,st=streak(s);
var list=[{icon:'◆',name:'Primeiro passo',desc:'Conclua sua primeira fase',ok:done>=1},
{icon:'●',name:'Pegando o ritmo',desc:'Conclua 5 fases',ok:done>=5},
{icon:'▲',name:'Dez fases',desc:'Conclua 10 fases',ok:done>=10},
{icon:'◐',name:'Meio do caminho',desc:'Conclua 26 fases',ok:done>=26},
{icon:'★',name:'Jornada completa',desc:'Conclua as 52 fases',ok:done>=52},
{icon:'◑',name:'Sequência de 3 dias',desc:'Jogue em 3 dias seguidos',ok:st>=3},
{icon:'◕',name:'Sequência de 7 dias',desc:'Jogue em 7 dias seguidos',ok:st>=7},
{icon:'⬢',name:'Nível Estudante',desc:'Alcance o nível 3',ok:levelFor(xp).cur.n>=3},
{icon:'♥',name:'Sem tropeçar',desc:'Acerte 10 quizzes de primeira',ok:Object.keys(s.quiz).filter(function(k){return s.quiz[k].firstTry;}).length>=10},
{icon:'▣',name:'Caçador de baús',desc:'Abra 3 baús de módulo',ok:Object.keys(s.chests).length>=3},
{icon:'💎',name:'Primeiras gemas',desc:'Ganhe 30 gemas jogando',ok:(s.gems||0)>=30},
{icon:'🎯',name:'Missão cumprida',desc:'Complete uma missão diária',ok:Object.keys(s.missions||{}).length>=1},
{icon:'🧠',name:'Memória viva',desc:'Faça 5 revisões espaçadas',ok:Object.keys(s.srs||{}).filter(function(k){return s.srs[k].reviews>=1;}).length>=5}];
Object.keys(TRAILS).forEach(function(tr){var t=trailStats(s,tr);
list.push({icon:'✦',name:'Trilha completa',desc:'Complete '+TRAILS[tr],ok:t.total>0&&t.done===t.total});});
return list;}

function todayXp(s){var t=dkey(new Date());return s.xpLog.filter(function(e){return dkey(new Date(e.at))===t;}).reduce(function(a,e){return a+e.xp;},0);}
function missionsToday(s){var t=dkey(new Date());var doneToday=Object.keys(s.done).filter(function(p){return s.done[p]===t;}).length;
var quizToday=s.xpLog.filter(function(e){return dkey(new Date(e.at))===t&&e.xp===QUIZ_XP;}).length;
var reviewedToday=(s.activity&&s.activity[t]&&s.activity[t].reviews)||0;
return[{id:'lesson',icon:'▶',name:'Complete 1 fase hoje',cur:Math.min(doneToday,1),goal:1,xp:10,gems:5},
{id:'quiz',icon:'🎯',name:'Acerte 1 quiz hoje',cur:Math.min(quizToday,1),goal:1,xp:5,gems:3},
{id:'goal',icon:'🔥',name:'Bata sua meta de '+(s.dailyGoal||20)+' XP',cur:Math.min(todayXp(s),s.dailyGoal||20),goal:s.dailyGoal||20,xp:15,gems:8},
{id:'review',icon:'🧠',name:'Revise 1 erro ou fase',cur:Math.min(reviewedToday,1),goal:1,xp:8,gems:4}].map(function(m){
m.claimed=!!(s.missions&&s.missions[t+':'+m.id]);m.complete=m.cur>=m.goal;return m;});}
function claimMission(id){var s=load(),t=dkey(new Date());var m=missionsToday(s).filter(function(x){return x.id===id;})[0];
if(!m||!m.complete||m.claimed){guideToast(m&&m.claimed?'Missão já resgatada hoje.':'Complete a missão para resgatar.');return;}
s.missions[t+':'+id]=true;s.bonus+=m.xp;s.gems=(s.gems||0)+m.gems;s.xpLog.push({at:Date.now(),xp:m.xp});save(s);
beep('win',s.sound);render();guideToast('Missão cumprida! +'+m.xp+' XP e +'+m.gems+' gemas 💎');}
function srsDue(s){var t=dkey(new Date());return LESSONS.filter(function(l){var r=s.srs&&s.srs[l.p];
return isDone(s,l.p)&&(!r||r.due<=t);}).slice(0,5);}
function reviewLesson(p){var s=load(),r=(s.srs&&s.srs[p])||{stage:0,reviews:0};
var intervals=[1,3,7,14,30];r.stage=Math.min((r.stage||0)+1,intervals.length-1);r.reviews=(r.reviews||0)+1;
var d=new Date();d.setDate(d.getDate()+intervals[r.stage]);r.due=dkey(d);s.srs[p]=r;
var t=dkey(new Date());s.activity[t]=s.activity[t]||{};s.activity[t].reviews=(s.activity[t].reviews||0)+1;
s.gems=(s.gems||0)+2;save(s);render();guideToast('Revisão feita! Próxima em '+intervals[r.stage]+' dias. +2 gemas 💎');}
function buyWithGems(kind){var s=load();
if(kind==='heart'){if(s.hearts>=MAX_HEARTS){guideToast('Corações cheios.');return;}
if((s.gems||0)<10){guideToast('Você precisa de 10 gemas. Complete missões!');return;}
s.gems-=10;s.hearts=MAX_HEARTS;s.heartsAt=Date.now();guideToast('Corações recarregados! ♥');}
else{if((s.gems||0)<20){guideToast('Você precisa de 20 gemas para o congelamento.');return;}
s.gems-=20;s.freezes=(s.freezes||0)+1;guideToast('Congelamento de sequência guardado ❄');}
save(s);render();}
function useFreeze(){var s=load();var d=new Date();d.setDate(d.getDate()-1);var y=dkey(d);
var played=Object.keys(s.done).some(function(p){return s.done[p]===y;})||(s.activity&&s.activity[y]);
if(played){guideToast('Ontem você jogou, não precisa congelar.');return;}
if(s.frozenDays[y]){guideToast('Ontem já está congelado.');return;}
if(!(s.freezes>0)){guideToast('Sem congelamento. Compre com 20 gemas.');return;}
s.freezes--;s.frozenDays[y]=true;save(s);render();guideToast('Sequência protegida ❄');}
function stats(s){var done=LESSONS.filter(function(l){return isDone(s,l.p);}).length;
var xp=done*XP+(s.bonus||0);
var next=LESSONS.filter(function(l){return !isDone(s,l.p);})[0]||null;var ach=achievements(s,xp);
var attempts=0,correct=0;Object.keys(s.quiz).forEach(function(k){attempts+=s.quiz[k].attempts||0;correct+=s.quiz[k].correctAttempts||(s.quiz[k].correct?1:0);});
return{done:done,total:LESSONS.length,pct:Math.round(done/LESSONS.length*100),xp:xp,level:levelFor(xp),
streak:streak(s),next:next,ach:ach,achDone:ach.filter(function(a){return a.ok;}).length,
hearts:s.hearts,league:leagueFor(weeklyXp(s)),accuracy:attempts?Math.round(correct/attempts*100):null,
mistakes:s.mistakes.filter(function(m){return !m.reviewed;}).length,gems:s.gems||0,todayXp:todayXp(s),dailyGoal:s.dailyGoal||20,missions:missionsToday(s),srsDue:srsDue(s),freezes:s.freezes||0};}
function currentLesson(){var p=decodeURIComponent(location.pathname);
for(var i=0;i<LESSONS.length;i++)if(p.endsWith('/'+LESSONS[i].p))return LESSONS[i];return null;}
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function guideSVG(size){return '<svg class="binah-guide" width="'+size+'" height="'+size+'" viewBox="0 0 100 100" role="img" aria-label="Bina, sua guia">'
+'<circle cx="50" cy="54" r="38" fill="#C9A44C"/><circle cx="50" cy="54" r="38" fill="none" stroke="#E8CF8F" stroke-width="3"/>'
+'<ellipse cx="50" cy="62" rx="24" ry="20" fill="#F7F4EE"/>'
+'<circle cx="38" cy="48" r="10" fill="#F7F4EE"/><circle cx="62" cy="48" r="10" fill="#F7F4EE"/>'
+'<circle cx="38" cy="49" r="4.5" fill="#101828"/><circle cx="62" cy="49" r="4.5" fill="#101828"/>'
+'<circle cx="39.5" cy="47.5" r="1.5" fill="#fff"/><circle cx="63.5" cy="47.5" r="1.5" fill="#fff"/>'
+'<path d="M44 60 Q50 66 56 60" stroke="#101828" stroke-width="3" fill="none" stroke-linecap="round"/>'
+'<path d="M50 8 L54 18 L50 14 L46 18 Z" fill="#E8CF8F"/><circle cx="50" cy="10" r="3" fill="#F7F4EE"/></svg>';}
function heartsHTML(n){var h='';for(var i=0;i<MAX_HEARTS;i++)h+='<span class="'+(i<n?'on':'off')+'" aria-hidden="true">♥</span>';
return '<span class="binah-hearts" role="img" aria-label="'+n+' de '+MAX_HEARTS+' corações">'+h+'</span>';}
var audioCtx=null;
function beep(kind,soundOn){if(!soundOn)return;try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();
var notes=kind==='good'?[660,880]:kind==='bad'?[220,165]:[523,659,784];
notes.forEach(function(f,i){var o=audioCtx.createOscillator(),g=audioCtx.createGain();
o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.12,audioCtx.currentTime+i*.12);
g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+i*.12+.22);
o.connect(g);g.connect(audioCtx.destination);o.start(audioCtx.currentTime+i*.12);o.stop(audioCtx.currentTime+i*.12+.24);});}catch(e){}}
var CSS=[
'.binah-hud{position:fixed;left:12px;bottom:12px;z-index:60;display:flex;gap:10px;align-items:center;background:rgba(16,24,40,.97);color:#F7F4EE;border:2px solid rgba(201,164,76,.6);border-radius:999px;padding:7px 16px 7px 7px;font-family:Inter,system-ui,sans-serif;box-shadow:0 6px 0 rgba(0,0,0,.45),0 16px 36px rgba(0,0,0,.35);text-decoration:none}',
'.binah-hud:focus-visible,.binah-node:focus-visible,.binah-btn:focus-visible,.binah-chest:focus-visible{outline:3px solid #C9A44C;outline-offset:3px}',
'.binah-hud .lv{width:42px;height:42px;border-radius:50%;background:#C9A44C;color:#101828;display:grid;place-items:center;font-family:"Space Grotesk",sans-serif;font-weight:700;font-size:18px;box-shadow:inset 0 -4px 0 rgba(0,0,0,.25)}',
'.binah-hud small{display:block;color:#CFC7B4;font-size:11px}.binah-hud strong{font-size:14px}',
'.binah-xpbar{display:block;width:96px;height:8px;background:rgba(247,244,238,.22);border-radius:99px;overflow:hidden;margin-top:4px}',
'.binah-xpbar i{display:block;height:100%;background:linear-gradient(90deg,#C9A44C,#E8CF8F);transition:width .8s ease;border-radius:99px}',
'.binah-hearts{letter-spacing:2px;font-size:15px}.binah-hearts .on{color:#E5534B}.binah-hearts .off{color:rgba(247,244,238,.25)}',
'.binah-map{position:relative;display:flex;flex-direction:column;gap:2px;padding:14px 0 30px;font-family:Inter,system-ui,sans-serif;max-width:560px;margin:0 auto}',
'.binah-node{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:6px;width:180px;text-decoration:none;color:inherit;padding:8px 0;background:none;border:0;cursor:pointer;font-family:inherit}',
'.binah-node.pos0{align-self:center}.binah-node.pos1{align-self:flex-end;margin-right:8%}.binah-node.pos2{align-self:center}.binah-node.pos3{align-self:flex-start;margin-left:8%}',
'.binah-dot{position:relative;width:74px;height:74px;border-radius:50%;display:grid;place-items:center;font-family:"Space Grotesk",sans-serif;font-weight:700;font-size:24px;background:#39445A;color:#9AA3B2;box-shadow:0 8px 0 #232B3A;transition:transform .15s ease}',
'.binah-dot:before{content:"";position:absolute;inset:7px;border-radius:50%;background:rgba(255,255,255,.08)}',
'.binah-node:hover .binah-dot{transform:translateY(-3px)}.binah-node:active .binah-dot{transform:translateY(5px);box-shadow:0 3px 0 #232B3A}',
'.binah-node.done .binah-dot{background:#C9A44C;color:#101828;box-shadow:0 8px 0 #8A6D2B}',
'.binah-node.current .binah-dot{background:#E8CF8F;color:#101828;box-shadow:0 8px 0 #8A6D2B;animation:binahBounce 1.4s ease-in-out infinite}',
'@keyframes binahBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}',
'.binah-node.locked{cursor:not-allowed}.binah-node.locked .binah-dot{background:#232B3A;color:#5B6577;box-shadow:0 8px 0 #161D2B}',
'.binah-node .lbl{background:rgba(16,24,40,.94);color:#F7F4EE;border:2px solid rgba(201,164,76,.35);border-radius:16px;padding:8px 14px;text-align:center;max-width:190px}',
'.binah-node .lbl strong{display:block;font-size:13px;line-height:1.3}.binah-node .lbl small{color:#CFC7B4;font-size:11px}',
'.binah-node.current .lbl{border-color:#C9A44C}',
'.binah-start{position:relative;background:#F7F4EE;color:#101828;font-family:"Space Grotesk",sans-serif;font-weight:700;font-size:13px;letter-spacing:.08em;border:2px solid #C9A44C;border-radius:14px;padding:7px 16px;animation:binahBounce 1.4s ease-in-out infinite}',
'.binah-start:after{content:"";position:absolute;left:50%;bottom:-9px;transform:translateX(-50%);border:5px solid transparent;border-top-color:#C9A44C}',
'.binah-trail-head{position:relative;z-index:1;align-self:stretch;background:linear-gradient(135deg,#101828,#1D2A44);color:#F7F4EE;border:2px solid #C9A44C;border-radius:20px;padding:14px 20px;font-family:"Space Grotesk",sans-serif;margin:26px 0 14px;text-align:center;box-shadow:0 6px 0 rgba(0,0,0,.4)}',
'.binah-trail-head strong{font-size:18px;color:#E8CF8F}.binah-trail-head small{display:block;color:#CFC7B4;font-family:Inter,sans-serif;margin-top:3px}',
'.binah-chest{align-self:center;position:relative;z-index:1;background:none;border:0;cursor:pointer;font-family:Inter,sans-serif;color:inherit;display:flex;flex-direction:column;align-items:center;gap:5px;padding:10px}',
'.binah-chest .box{width:66px;height:54px;border-radius:14px;background:#39445A;display:grid;place-items:center;font-size:28px;box-shadow:0 7px 0 #232B3A;color:#9AA3B2}',
'.binah-chest.ready .box{background:#C9A44C;color:#101828;box-shadow:0 7px 0 #8A6D2B;animation:binahBounce 1.2s ease-in-out infinite}',
'.binah-chest small{font-size:11px;color:#CFC7B4}.binah-chest.ready small{color:#E8CF8F;font-weight:700}',
'.binah-guide-card{display:flex;gap:14px;align-items:center;background:rgba(16,24,40,.94);border:2px solid rgba(201,164,76,.5);border-radius:22px;padding:14px 18px;color:#F7F4EE;font-family:Inter,sans-serif;max-width:560px;margin:14px auto;box-shadow:0 6px 0 rgba(0,0,0,.35)}',
'.binah-guide-card .bubble{background:#F7F4EE;color:#101828;border-radius:16px;padding:10px 14px;font-size:14px;line-height:1.45;position:relative}',
'.binah-guide-card .bubble:before{content:"";position:absolute;left:-8px;top:50%;transform:translateY(-50%);border:5px solid transparent;border-right-color:#F7F4EE}',
'.binah-guide{flex:0 0 auto;animation:binahBounce 2.4s ease-in-out infinite}',
'.binah-word{display:flex;gap:12px;align-items:center;justify-content:space-between;background:linear-gradient(135deg,rgba(201,164,76,.16),rgba(16,24,40,.94));border:2px dashed rgba(201,164,76,.65);border-radius:22px;padding:14px 18px;color:#F7F4EE;font-family:Inter,sans-serif;max-width:560px;margin:14px auto;text-align:left}',
'.binah-word small{display:block;color:#E8CF8F;font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:11px}',
'.binah-word strong{font-family:"Space Grotesk",sans-serif;font-size:24px;color:#F7F4EE}',
'.binah-word p{margin:2px 0 0;color:#CFC7B4;font-size:14px;line-height:1.45}',
'.binah-word .acts{display:flex;flex-direction:column;gap:8px;flex:0 0 auto}',
'.binah-word a{color:#E8CF8F;font-size:13px;font-weight:700}',
'.binah-ach{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;font-family:Inter,system-ui,sans-serif}',
'.binah-ach .card{border:2px solid rgba(201,164,76,.35);border-radius:20px;padding:16px;background:rgba(16,24,40,.92);color:#F7F4EE;opacity:.55;filter:grayscale(.6);box-shadow:0 5px 0 rgba(0,0,0,.35)}',
'.binah-ach .card.ok{opacity:1;filter:none;border-color:#C9A44C}',
'.binah-ach .ic{font-size:26px;color:#C9A44C}.binah-ach strong{display:block;margin:6px 0 4px}.binah-ach small{color:#CFC7B4;line-height:1.4;display:block}',
'.binah-mission{position:sticky;top:0;z-index:58;display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;padding:10px 14px;background:rgba(16,24,40,.98);color:#F7F4EE;font-family:Inter,sans-serif;border-bottom:2px solid #C9A44C}',
'.binah-mission a{color:#E8CF8F;text-decoration:none;font-weight:700;font-size:14px}',
'.binah-steps{display:flex;gap:6px;align-items:center}.binah-steps i{width:34px;height:10px;border-radius:99px;background:rgba(247,244,238,.22);display:block}',
'.binah-steps i.on{background:#C9A44C}.binah-mission .xp{font-weight:700;color:#E8CF8F}',
'.binah-sound{background:none;border:1px solid rgba(247,244,238,.4);color:#F7F4EE;border-radius:99px;padding:5px 12px;cursor:pointer;font-family:Inter,sans-serif;font-size:12px}',
'.binah-bar{position:sticky;bottom:0;z-index:55;display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap;padding:14px 16px;background:rgba(16,24,40,.98);color:#F7F4EE;font-family:Inter,system-ui,sans-serif;border-top:2px solid #C9A44C;text-align:center}',
'.binah-btn{cursor:pointer;border:0;border-radius:16px;padding:14px 26px;background:#C9A44C;color:#101828;font-weight:700;font-size:16px;box-shadow:0 5px 0 #8A6D2B;transition:transform .12s ease;text-decoration:none;display:inline-block;font-family:Inter,system-ui,sans-serif;text-transform:uppercase;letter-spacing:.04em}',
'.binah-btn:hover{transform:translateY(-2px)}.binah-btn:active{transform:translateY(4px);box-shadow:0 1px 0 #8A6D2B}',
'.binah-btn.ghost{background:transparent;color:#F7F4EE;border:2px solid rgba(247,244,238,.5);box-shadow:none}',
'.binah-feedback{border-radius:18px;padding:16px 18px;margin-top:16px;font-family:Inter,sans-serif;display:flex;gap:12px;align-items:center;animation:binahPop .3s ease}',
'.binah-feedback.good{background:rgba(31,163,107,.18);border:2px solid #1FA36B;color:#D9F5E7}',
'.binah-feedback.bad{background:rgba(229,83,75,.16);border:2px solid #E5534B;color:#FBE3E1}',
'.binah-feedback strong{font-family:"Space Grotesk",sans-serif}',
'.quiz-card .option{display:flex;align-items:center;gap:12px;border:2px solid rgba(201,164,76,.35);border-bottom-width:5px;border-radius:16px;padding:14px 16px;margin:10px 0;cursor:pointer;transition:all .15s ease;font-family:Inter,sans-serif}',
'.quiz-card .option:hover{border-color:#C9A44C;transform:translateY(-1px)}',
'.quiz-card .option:has(input:checked){border-color:#C9A44C;background:rgba(201,164,76,.14)}',
'.quiz-card .option.right{border-color:#1FA36B;background:rgba(31,163,107,.16)}',
'.quiz-card .option.wrong{border-color:#E5534B;background:rgba(229,83,75,.14);animation:binahShake .4s ease}',
'.binah-quiz-mode{display:inline-flex;align-items:center;gap:8px;background:rgba(201,164,76,.16);border:2px solid rgba(201,164,76,.55);color:#E8CF8F;border-radius:999px;padding:6px 14px;font-family:Inter,sans-serif;font-size:13px;font-weight:700;margin:0 0 10px}',
'.binah-listen{cursor:pointer;background:#101828;color:#E8CF8F;border:2px solid #C9A44C;border-radius:999px;padding:10px 18px;font-family:Inter,sans-serif;font-weight:700;font-size:14px;min-height:44px;margin:0 0 12px 8px;box-shadow:0 4px 0 #8A6D2B}',
'.binah-listen:active{transform:translateY(3px);box-shadow:0 1px 0 #8A6D2B}',
'.binah-blank-line{font-family:Inter,sans-serif;font-size:17px;margin:4px 0 14px}',
'.binah-blank{display:inline-block;min-width:140px;text-align:center;border-bottom:3px dashed #C9A44C;color:#E8CF8F;font-weight:700;padding:2px 10px}',
'.quiz-card form.binah-complete .option{border-radius:999px;box-shadow:0 4px 0 rgba(138,109,43,.7)}',
'.quiz-card form.binah-complete .option:active{transform:translateY(3px);box-shadow:0 1px 0 rgba(138,109,43,.7)}',
'.binah-seq{min-height:56px;border:2px dashed rgba(201,164,76,.6);border-radius:16px;padding:10px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px;font-family:Inter,sans-serif}',
'.binah-seq:empty::after{content:"Toque nas palavras abaixo, na ordem certa";color:#CFC7B4;font-size:14px}',
'.binah-chip{cursor:pointer;background:#101828;color:#F7F4EE;border:2px solid #C9A44C;border-radius:999px;padding:10px 16px;font-family:Inter,sans-serif;font-weight:700;font-size:15px;min-height:44px;box-shadow:0 4px 0 #8A6D2B}',
'.binah-chip:active{transform:translateY(3px);box-shadow:0 1px 0 #8A6D2B}',
'.binah-chip[disabled]{opacity:.35;cursor:default;box-shadow:none}',
'.binah-chip.in-seq{background:rgba(201,164,76,.2);color:#E8CF8F}',
'.binah-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}',
'.binah-pairs{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 12px}',
'.binah-pair-col{display:flex;flex-direction:column;gap:8px}',
'.binah-pair-btn{cursor:pointer;background:#101828;color:#F7F4EE;border:2px solid rgba(201,164,76,.55);border-bottom-width:5px;border-radius:16px;padding:12px 14px;font-family:Inter,sans-serif;font-weight:700;font-size:15px;min-height:52px;text-align:left;transition:all .15s ease}',
'.binah-pair-btn:hover{border-color:#C9A44C}',
'.binah-pair-btn.sel{border-color:#E8CF8F;background:rgba(201,164,76,.22)}',
'.binah-pair-btn.ok{border-color:#1FA36B;background:rgba(31,163,107,.2);color:#D9F5E7;cursor:default}',
'.binah-pair-btn.wrong{border-color:#E5534B;background:rgba(229,83,75,.16);animation:binahShake .4s ease}',
'.binah-pair-btn[disabled]{opacity:.85}',
'@keyframes binahShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}',
'.binah-toast{position:fixed;inset:0;z-index:80;display:grid;place-items:center;background:rgba(8,12,20,.6);font-family:Inter,system-ui,sans-serif;padding:18px;overflow:hidden}',
'.binah-toast .box{background:#101828;color:#F7F4EE;border:2px solid #C9A44C;border-radius:28px;padding:28px;text-align:center;max-width:440px;width:100%;animation:binahPop .35s ease;box-shadow:0 10px 0 rgba(0,0,0,.45)}',
'@keyframes binahPop{from{transform:scale(.85);opacity:0}to{transform:scale(1);opacity:1}}',
'.binah-toast .xp{font-family:"Space Grotesk",sans-serif;font-size:46px;font-weight:700;color:#E8CF8F;animation:binahBounce 1.2s ease-in-out infinite}',
'.binah-toast h2{font-family:"Space Grotesk",sans-serif;margin:8px 0}.binah-toast p{color:#CFC7B4;line-height:1.55}',
'.binah-toast .row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px}',
'.binah-stats-row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:14px 0}',
'.binah-stats-row span{border:2px solid rgba(201,164,76,.45);border-radius:16px;padding:8px 14px;font-size:13px}.binah-stats-row strong{color:#E8CF8F;display:block;font-size:17px}',
'.binah-confetti{position:absolute;top:-8px;width:9px;height:14px;border-radius:2px;animation:binahFall 1.7s ease-in forwards}',
'@keyframes binahFall{to{transform:translateY(105vh) rotate(560deg);opacity:0}}',
'.binah-panel{background:rgba(16,24,40,.94);border:2px solid rgba(201,164,76,.45);border-radius:22px;padding:20px;color:#F7F4EE;font-family:Inter,sans-serif;margin:18px 0;box-shadow:0 6px 0 rgba(0,0,0,.35)}',
'.binah-panel h3{font-family:"Space Grotesk",sans-serif;color:#E8CF8F;margin:0 0 8px}.binah-panel p{color:#CFC7B4;line-height:1.55}',
'.binah-mistake{border-top:1px solid rgba(247,244,238,.15);padding:12px 0}.binah-mistake a{color:#E8CF8F}',
'a.btn-primary,a.btn-secondary{display:inline-flex;align-items:center;justify-content:center;min-height:48px;text-decoration:none;text-align:center;cursor:pointer;border-radius:16px!important;box-shadow:0 5px 0 rgba(0,0,0,.4)}',
'a:focus-visible,button:focus-visible{outline:3px solid #C9A44C;outline-offset:3px}',
'.binah-skip{position:absolute;left:-9999px;top:8px;z-index:100;background:#C9A44C;color:#101828;padding:10px 16px;border-radius:99px;font-family:Inter,sans-serif;font-weight:700}',
'.binah-skip:focus{left:8px}',
'.binah-search{margin:16px 0;font-family:Inter,sans-serif;text-align:left}',
'.binah-search label{display:block;font-weight:700;color:#E8CF8F;margin:0 0 8px}',
'.binah-search input{width:100%;box-sizing:border-box;min-height:52px;border-radius:16px;border:2px solid rgba(201,164,76,.6);background:#101828;color:#F7F4EE;padding:12px 16px;font-size:16px;font-family:Inter,sans-serif}',
'.binah-search input::placeholder{color:#CFC7B4}',
'.binah-search-results{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:8px}',
'.binah-search-results li{background:rgba(16,24,40,.94);border:2px solid rgba(201,164,76,.35);border-radius:16px;padding:12px 14px;color:#F7F4EE}',
'.binah-search-results a{color:#E8CF8F;font-weight:700;text-decoration:none}',
'.binah-search-results small{display:block;color:#CFC7B4;margin-top:2px}',
'.binah-search-empty{color:#CFC7B4;margin:10px 2px 0}',
'@media(max-width:640px){.binah-hud{left:8px;bottom:8px;padding-right:12px}.binah-xpbar{width:60px}.binah-dot{width:66px;height:66px;font-size:21px}.binah-node{width:150px}.binah-node.pos1{margin-right:2%}.binah-node.pos3{margin-left:2%}.binah-bar{padding-bottom:92px}.binah-guide-card{margin:12px}}',
'@media(prefers-reduced-motion:reduce){.binah-node.current .binah-dot,.binah-start,.binah-guide,.binah-toast .xp,.binah-confetti,.binah-chest.ready .box{animation:none}.binah-xpbar i{transition:none}}'
].join('\n');
function nodeHTML(l,s,st,idx){var done=isDone(s,l.p),current=st.next&&st.next.p===l.p;
var state=done?'done':current?'current':'locked';
var icon=done?'✓':current?'▶':'🔒';
var sub=done?'Concluída · +'+XP+' XP':current?'Sua próxima fase · vale '+XP+' XP':'Bloqueada · complete a fase atual';
var inner=(current?'<span class="binah-start">COMEÇAR</span>':'')
+'<span class="binah-dot" aria-hidden="true">'+icon+'</span>'
+'<span class="lbl"><strong>'+esc(l.t)+'</strong><small>'+esc(sub)+'</small></span>';
var cls='binah-node '+state+' pos'+(idx%4);
if(state==='locked')return '<button type="button" class="'+cls+'" data-binah-locked aria-label="'+esc(l.t)+' — bloqueada. Complete a fase atual para desbloquear.">'+inner+'</button>';
return '<a class="'+cls+'" href="'+BASE+esc(l.p)+'" aria-label="'+esc(l.t)+' — '+esc(sub)+'">'+inner+'</a>';}
function chestHTML(mod,s){var complete=mod.lessons.every(function(l){return isDone(s,l.p);});
var claimed=!!s.chests[mod.key];
var cls='binah-chest'+(complete&&!claimed?' ready':'');
var label=claimed?'Baú aberto · +'+CHEST_XP+' XP':complete?'Baú pronto! Toque para abrir · +'+CHEST_XP+' XP':'Baú do módulo · complete para abrir';
return '<button type="button" class="'+cls+'" data-binah-chest="'+esc(mod.key)+'" aria-label="'+esc(label)+'"><span class="box" aria-hidden="true">'+(claimed?'★':'▣')+'</span><small>'+esc(label)+'</small></button>';}
function renderMap(el,s,st,mini){var html='',items=LESSONS;
if(mini){var idx=st.next?LESSONS.indexOf(st.next):LESSONS.length-1;items=LESSONS.slice(Math.max(0,idx-1),Math.min(LESSONS.length,idx+4));}
var mods=modules(),modEnd={};mods.forEach(function(m){modEnd[m.lessons[m.lessons.length-1].p]=m;});
var last=null;
items.forEach(function(l){if(!mini&&l.tr!==last){last=l.tr;var t=trailStats(s,l.tr);
html+='<div class="binah-trail-head"><strong>'+esc(TRAILS[l.tr])+'</strong><small>'+t.done+' de '+t.total+' fases · '+t.pct+'% da trilha</small></div>';}
html+=nodeHTML(l,s,st,LESSONS.indexOf(l));
if(!mini&&modEnd[l.p])html+=chestHTML(modEnd[l.p],s);});
if(!mini)html+='<div class="binah-trail-head"><strong>Conversão ao Judaísmo</strong><small>Em breve · nova trilha em construção</small></div>';
el.innerHTML=html;
el.querySelectorAll('[data-binah-locked]').forEach(function(b){b.addEventListener('click',function(){
b.style.animation='binahShake .4s ease';setTimeout(function(){b.style.animation='';},450);
guideToast('Complete a fase atual para desbloquear esta. Um passo de cada vez.');});});
el.querySelectorAll('[data-binah-chest]').forEach(function(b){b.addEventListener('click',function(){claimChest(b.getAttribute('data-binah-chest'));});});}
function guideToast(msg){var old=document.querySelector('.binah-guide-toast');if(old)old.remove();
var t=document.createElement('div');t.className='binah-guide-card binah-guide-toast';
t.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:70;width:min(92vw,480px);margin:0';
t.innerHTML=guideSVG(52)+'<div class="bubble">'+esc(msg)+'</div>';document.body.appendChild(t);
setTimeout(function(){t.remove();},3600);}
function claimChest(key){var s=load();if(s.chests[key]){guideToast('Este baú já foi aberto. Continue a jornada!');return;}
var mod=modules().filter(function(m){return m.key===key;})[0];if(!mod)return;
if(!mod.lessons.every(function(l){return isDone(s,l.p);})) {guideToast('Complete todas as fases deste módulo para abrir o baú.');return;}
var before=stats(s);s.chests[key]=dkey(new Date());s.bonus+=CHEST_XP;s.gems=(s.gems||0)+15;
s.xpLog.push({at:Date.now(),xp:CHEST_XP});save(s);var after=render();
beep('win',s.sound);celebrate(before,after,{t:'Baú do módulo'},CHEST_XP,'Baú aberto!');}
function render(){var s=load(),st=stats(s);
var set=function(sel,val){document.querySelectorAll(sel).forEach(function(el){el.textContent=val;});};
set('[data-binah-progress-percent]',st.pct+'%');
set('[data-binah-progress-count]',st.done+' de '+st.total+' lições concluídas');
set('[data-binah-progress-done]',String(st.done));
set('[data-binah-xp]',st.xp+' XP');
set('[data-binah-level]','Nível '+st.level.cur.n+' · '+st.level.cur.name);
set('[data-binah-level-next]',st.level.next?'Faltam '+(st.level.next.xp-st.xp)+' XP para o nível '+st.level.next.n+' · '+st.level.next.name:'Nível máximo da jornada');
set('[data-binah-streak]',st.streak+(st.streak===1?' dia de sequência':' dias de sequência'));
set('[data-binah-ach-count]',st.achDone+' de '+st.ach.length+' conquistas');
set('[data-binah-next-title]',st.next?st.next.t:'Jornada completa');
set('[data-binah-next-sub]',st.next?TRAILS[st.next.tr]+' · vale '+XP+' XP':'Você concluiu as 52 lições');
document.querySelectorAll('[data-binah-progress-bar]').forEach(function(el){el.style.width=st.pct+'%';
el.setAttribute('role','progressbar');el.setAttribute('aria-valuenow',st.pct);el.setAttribute('aria-valuemin','0');el.setAttribute('aria-valuemax','100');});
document.querySelectorAll('[data-binah-xp-bar]').forEach(function(el){el.style.width=st.level.pct+'%';});
document.querySelectorAll('[data-binah-next-link]').forEach(function(el){if(st.next)el.setAttribute('href',BASE+st.next.p);});
document.querySelectorAll('[data-binah-trail-percent]').forEach(function(el){el.textContent=trailStats(s,el.getAttribute('data-binah-trail-percent')).pct+'%';});
document.querySelectorAll('[data-binah-trail-count]').forEach(function(el){var t=trailStats(s,el.getAttribute('data-binah-trail-count'));el.textContent=t.done+' de '+t.total+' lições';});
document.querySelectorAll('[data-binah-trail-bar]').forEach(function(el){el.style.width=trailStats(s,el.getAttribute('data-binah-trail-bar')).pct+'%';});
document.querySelectorAll('[data-binah-map]').forEach(function(el){renderMap(el,s,st,false);});
document.querySelectorAll('[data-binah-map-mini]').forEach(function(el){renderMap(el,s,st,true);});
document.querySelectorAll('[data-binah-achievements]').forEach(function(el){
el.innerHTML=st.ach.map(function(a){return '<div class="card'+(a.ok?' ok':'')+'"><span class="ic" aria-hidden="true">'+a.icon+'</span><strong>'+esc(a.name)+'</strong><small>'+esc(a.desc)+'</small><small>'+(a.ok?'Desbloqueada':'Bloqueada')+'</small></div>';}).join('');});
var hud=document.querySelector('.binah-hud');
if(hud){hud.querySelector('.lv').textContent=st.level.cur.n;
hud.querySelector('.hud-main').innerHTML=st.xp+' XP · '+esc(st.level.cur.name);
hud.querySelector('.hud-sub').innerHTML=st.done+'/'+st.total+' · 🔥 '+st.streak+' · 💎 '+st.gems+' · '+heartsHTML(st.hearts);
hud.querySelector('.binah-xpbar i').style.width=st.level.pct+'%';
hud.setAttribute('aria-label','Seu jogo: nível '+st.level.cur.n+', '+st.xp+' XP, sequência de '+st.streak+' dias, '+st.hearts+' corações. Abrir progresso');}
document.querySelectorAll('[data-binah-guide]').forEach(function(el){
var msg=st.done===0?'Oi! Eu sou a Bina, sua guia. Toque em COMEÇAR e jogue sua primeira fase.':
st.next?'Você está no nível '+st.level.cur.n+'. Sua próxima fase é '+st.next.t+'. Vamos?':
'Jornada completa! Você concluiu todas as fases. Que tal revisar seus erros?';
el.innerHTML=guideSVG(64)+'<div class="bubble">'+esc(msg)+'</div>';});
document.querySelectorAll('[data-binah-word]').forEach(function(el){
var now=new Date(),day=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/864e5);
var w=WORDS[((day%WORDS.length)+WORDS.length)%WORDS.length];
el.innerHTML='<div><small>✦ Palavra do dia</small><strong>'+esc(w[0])+'</strong><p>'+esc(w[1])+'. Amanhã tem outra: volte para colecionar o vocabulário.</p></div>'
+'<div class="acts"><button type="button" class="binah-sound" data-binah-word-say aria-label="Ouvir a pronúncia de '+esc(w[0])+'">🔊 Ouvir</button>'
+'<a href="'+BASE+'roots/biblioteca/biblioteca.html">Ver glossário</a></div>';
var btn=el.querySelector('[data-binah-word-say]');
if(btn)btn.addEventListener('click',function(){try{var u=new SpeechSynthesisUtterance(w[0]);u.lang='pt-BR';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}});});
initSearch(s,st);
renderPanels(s,st);
return st;}

function normText(x){return String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function searchBinah(query,s,st){
var q=normText(query||'').trim();if(q.length<2)return{lessons:[],words:[]};
var lessons=LESSONS.filter(function(l){return normText(l.t).indexOf(q)>=0||normText(TRAILS[trailId(l.tr)]||'').indexOf(q)>=0;}).slice(0,8).map(function(l){
var done=isDone(s,l.p),current=!!(st.next&&st.next.p===l.p);
return{title:l.t,trail:TRAILS[trailId(l.tr)]||'',path:l.p,state:done?'done':current?'current':'locked'};});
var words=WORDS.filter(function(w){return normText(w[0]).indexOf(q)>=0||normText(w[1]).indexOf(q)>=0;}).slice(0,4)
.map(function(w){return{term:w[0],meaning:w[1]};});
return{lessons:lessons,words:words};}
function initSearch(s,st){
document.querySelectorAll('[data-binah-search]').forEach(function(host){
if(host.dataset.binahSearchReady){host._binahState={s:s,st:st};return;}
host.dataset.binahSearchReady='1';host._binahState={s:s,st:st};host.classList.add('binah-search');
var uid='binah-search-'+Math.random().toString(36).slice(2,8);
host.innerHTML='<label for="'+uid+'">Buscar uma fase ou termo</label>'
+'<input id="'+uid+'" type="search" autocomplete="off" placeholder="Ex.: shabat, Torá, Holocausto, mezuzá" aria-describedby="'+uid+'-hint">'
+'<p class="binah-search-empty" id="'+uid+'-hint">Digite pelo menos 2 letras. A busca ignora acentos e respeita as fases bloqueadas.</p>'
+'<div data-binah-search-out aria-live="polite"></div>';
var input=host.querySelector('input'),out=host.querySelector('[data-binah-search-out]');
input.addEventListener('input',function(){
var cur=host._binahState||{s:s,st:st};var r=searchBinah(input.value,cur.s,cur.st);
if(normText(input.value).trim().length<2){out.innerHTML='';return;}
if(!r.lessons.length&&!r.words.length){out.innerHTML='<p class="binah-search-empty">Nada encontrado para essa busca. Tente outro termo, como shabat ou Torá.</p>';return;}
var html='<ul class="binah-search-results">';
r.lessons.forEach(function(l){
var status=l.state==='done'?'Concluída ✓':l.state==='current'?'Sua próxima fase ▶':'Bloqueada 🔒 · complete a fase atual';
var title=l.state==='locked'?'<strong>'+esc(l.title)+'</strong>':'<a href="'+BASE+esc(l.path)+'">'+esc(l.title)+'</a>';
html+='<li>'+title+'<small>'+esc(l.trail)+' · '+status+'</small></li>';});
r.words.forEach(function(w){
html+='<li><a href="'+BASE+'roots/biblioteca/biblioteca.html">'+esc(w.term)+'</a><small>Glossário · '+esc(w.meaning)+'</small></li>';});
out.innerHTML=html+'</ul>';});});}
function renderPanels(s,st){var host=document.querySelector('[data-binah-panels]');if(!host)return;

var cal='';for(var ci=13;ci>=0;ci--){var cd=new Date();cd.setDate(cd.getDate()-ci);var ck=dkey(cd);
var played=Object.keys(s.done).some(function(p){return s.done[p]===ck;})||(s.activity&&s.activity[ck]);
cal+='<span title="'+ck+'" style="display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;margin:2px;background:'+(s.frozenDays&&s.frozenDays[ck]?'#7FB8F0':played?'#C9A44C':'rgba(247,244,238,.14)')+';color:#101828;font-size:11px;font-weight:700">'+cd.getDate()+'</span>';}
var missions='<div class="binah-panel"><h3>🎯 Missões de hoje · 💎 '+st.gems+' gemas</h3>'
+'<p>Meta diária: <strong>'+st.todayXp+' / '+st.dailyGoal+' XP</strong> <button type="button" class="binah-sound" data-binah-goal>Trocar meta</button></p>'
+st.missions.map(function(m){return '<div class="binah-mistake"><strong>'+m.icon+' '+esc(m.name)+'</strong> <small>'+m.cur+'/'+m.goal+' · +'+m.xp+' XP · +'+m.gems+' 💎</small> '
+(m.claimed?'<small>Resgatada ✓</small>':m.complete?'<button type="button" class="binah-sound" data-binah-mission="'+m.id+'">Resgatar</button>':'<small>Em andamento</small>')+'</div>';}).join('')
+'<p>'+cal+'<br><small>Últimos 14 dias · dourado jogou · azul congelado</small></p>'
+'<p><button type="button" class="binah-sound" data-binah-buy="heart">♥ Recarregar corações · 10 💎</button> '
+'<button type="button" class="binah-sound" data-binah-buy="freeze">❄ Congelamento · 20 💎 ('+st.freezes+' guardado)</button> '
+'<button type="button" class="binah-sound" data-binah-freeze>Usar em ontem</button></p></div>';
var srs='<div class="binah-panel"><h3>🧠 Revisão espaçada</h3>';
if(!st.srsDue.length)srs+='<p>Nada para revisar agora. Conclua fases e a Bina agenda revisões em 1, 3, 7, 14 e 30 dias para você não esquecer.</p>';
else srs+=st.srsDue.map(function(l){return '<div class="binah-mistake"><strong>'+esc(l.t)+'</strong> <a href="'+BASE+esc(l.p)+'">Rever fase</a> · <button type="button" class="binah-sound" data-binah-srs="'+esc(l.p)+'">Revisei · +2 💎</button></div>';}).join('');
srs+='</div>';
var lg=st.league;
var league='<div class="binah-panel"><h3>'+lg.cur.icon+' Liga '+esc(lg.cur.name)+' · pessoal</h3>'
+'<p>'+lg.weekly+' XP nos últimos 7 dias, só você, sem outros jogadores fingidos. '
+(lg.next?'Faltam '+(lg.next.xp-lg.weekly)+' XP esta semana para a Liga '+esc(lg.next.name)+'.':'Você está na liga mais alta.')+'</p>'
+'<p>'+heartsHTML(st.hearts)+' '+st.hearts+' de '+MAX_HEARTS+' corações · recarrega 1 a cada 30 minutos. Errar um quiz custa 1 coração, revisar erros devolve energia.</p></div>';
var open=s.mistakes.filter(function(m){return !m.reviewed;});
var review='<div class="binah-panel"><h3>Revisão de erros</h3>';
if(!open.length)review+='<p>Nenhum erro para revisar. Quando um quiz escapar, ele aparece aqui para você treinar de novo.</p>';
else review+=open.map(function(m,i){return '<div class="binah-mistake"><strong>'+esc(m.q)+'</strong><p>Você respondeu: '+esc(m.chosen)+'<br>Resposta certa: <strong>'+esc(m.correct)+'</strong></p>'
+'<a href="'+BASE+esc(m.lesson)+'">Rever a fase</a> · <button type="button" class="binah-sound" data-binah-review="'+i+'">Já revisei · +1 coração</button></div>';}).join('');
review+='</div>';host.innerHTML=missions+srs+league+review;
host.querySelectorAll('[data-binah-review]').forEach(function(b){b.addEventListener('click',function(){
var s2=load(),open2=s2.mistakes.filter(function(m){return !m.reviewed;});
var target=open2[Number(b.getAttribute('data-binah-review'))];if(!target)return;
target.reviewed=true;if(s2.hearts<MAX_HEARTS)s2.hearts++;save(s2);render();
guideToast('Erro revisado. +1 coração de volta.');});});
host.querySelectorAll('[data-binah-mission]').forEach(function(b){b.addEventListener('click',function(){claimMission(b.getAttribute('data-binah-mission'));});});
host.querySelectorAll('[data-binah-srs]').forEach(function(b){b.addEventListener('click',function(){reviewLesson(b.getAttribute('data-binah-srs'));});});
host.querySelectorAll('[data-binah-buy]').forEach(function(b){b.addEventListener('click',function(){buyWithGems(b.getAttribute('data-binah-buy'));});});
var fz=host.querySelector('[data-binah-freeze]');if(fz)fz.addEventListener('click',useFreeze);
var gl=host.querySelector('[data-binah-goal]');if(gl)gl.addEventListener('click',function(){var s3=load();var opts=[10,20,40,60];var i=opts.indexOf(s3.dailyGoal||20);s3.dailyGoal=opts[(i+1)%opts.length];save(s3);render();guideToast('Meta diária: '+s3.dailyGoal+' XP.');});
}
function celebrate(before,after,lesson,gained,title){
var newAch=after.ach.filter(function(a,i){return a.ok&&!before.ach[i].ok;});
var leveled=after.level.cur.n>before.level.cur.n;
var wrap=document.createElement('div');wrap.className='binah-toast';wrap.setAttribute('role','dialog');
wrap.setAttribute('aria-modal','true');wrap.setAttribute('aria-label',title||'Fase concluída');
var colors=['#C9A44C','#E8CF8F','#F7F4EE','#8A9485'],conf='';
for(var i=0;i<42;i++)conf+='<span class="binah-confetti" style="left:'+(Math.random()*100)+'%;background:'+colors[i%4]+';animation-delay:'+(Math.random()*.5)+'s"></span>';
wrap.innerHTML=conf+'<div class="box">'+guideSVG(84)+'<div class="xp">+'+gained+' XP</div><h2>'+esc(title||'Fase concluída!')+'</h2><p>'+esc(lesson.t)+' entrou para a sua jornada.'
+(leveled?'<br><strong>Você subiu para o nível '+after.level.cur.n+' · '+esc(after.level.cur.name)+'!</strong>':'')
+(newAch.length?'<br>Conquista desbloqueada: <strong>'+newAch.map(function(a){return esc(a.name);}).join(', ')+'</strong>.':'')
+'</p><div class="binah-stats-row"><span><strong>'+after.xp+' XP</strong>Total</span><span><strong>🔥 '+after.streak+'</strong>Sequência</span><span><strong>'+after.done+'/'+after.total+'</strong>Fases</span>'
+(after.accuracy!==null?'<span><strong>'+after.accuracy+'%</strong>Quizzes certos</span>':'')+'</div>'
+'<p>'+heartsHTML(after.hearts)+' · Liga '+esc(after.league.cur.name)
+(after.level.next?' · faltam '+(after.level.next.xp-after.xp)+' XP para o nível '+after.level.next.n:' · nível máximo')+'</p>'
+'<div class="row">'+(after.next?'<a class="binah-btn" href="'+BASE+esc(after.next.p)+'">Continuar: '+esc(after.next.t)+'</a>':'')
+'<button class="binah-btn ghost" type="button">Ficar aqui</button></div></div>';
document.body.appendChild(wrap);
var close=function(){wrap.remove();};
wrap.querySelector('button').addEventListener('click',close);
wrap.addEventListener('click',function(e){if(e.target===wrap)close();});
document.addEventListener('keydown',function k(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',k);}});
var f=wrap.querySelector('a,button');if(f)f.focus();}
function setupQuiz(lesson){var form=document.getElementById('quizForm');if(!form)return;
var idx=LESSONS.indexOf(lesson),mode=idx%6; // 0 escolha · 1 V/F · 2 escuta · 3 completar · 4 ordenar · 5 pares
var card=form.closest('.quiz-card'),h2=card?card.querySelector('h2'):null;
var correctVal0=form.getAttribute('data-correct');
var textOf=function(o){return o.textContent.replace(/\s+/g,' ').trim();};
var opts0=Array.prototype.slice.call(form.querySelectorAll('.option'));
var correctOpt=opts0.filter(function(o){var i=o.querySelector('input');return i&&i.value===correctVal0;})[0];
if(mode===4&&(!correctOpt||textOf(correctOpt).split(/\s+/).filter(Boolean).length<3))mode=0; // ordenar precisa de 3+ palavras
if(mode===1&&h2&&correctOpt&&opts0.length>1){
var wrongs=opts0.filter(function(o){return o!==correctOpt;});
var showCorrect=(idx%2===0);
var statement=showCorrect?correctOpt:wrongs[idx%wrongs.length];
var originalQ=h2.textContent.replace(/\s+/g,' ').trim();
h2.textContent='Verdadeiro ou falso: para “'+originalQ+'”, a resposta é “'+textOf(statement)+'”.';
opts0.forEach(function(o){o.remove();});
[['vf-v','Verdadeiro'],['vf-f','Falso']].forEach(function(pair){
var lab=document.createElement('label');lab.className='option';
lab.innerHTML='<input type="radio" name="quiz" value="'+pair[0]+'"> '+pair[1];
form.insertBefore(lab,form.querySelector('button'));});
form.setAttribute('data-correct',showCorrect?'vf-v':'vf-f');
form.setAttribute('data-success','✓ Correto! A resposta certa da pergunta é: '+textOf(correctOpt)+'.');}
var opts=Array.prototype.slice.call(form.querySelectorAll('.option'));
shuffle(opts);
var submitBtn=form.querySelector('button[type="submit"],button');
opts.forEach(function(o){form.insertBefore(o,submitBtn);});
var badge=document.createElement('p');badge.className='binah-quiz-mode';
badge.textContent=mode===1?'⚖️ Desafio verdadeiro ou falso':mode===2?'🎧 Desafio de escuta: ouça e escolha':mode===3?'🧩 Complete a resposta: toque na opção que falta':mode===4?'🔢 Ordene a resposta: toque nas palavras na ordem certa':mode===5?'🧩 Combine os pares: toque no termo e no significado':'🎯 Desafio de escolha';
form.parentNode.insertBefore(badge,form);
if(mode===3){form.classList.add('binah-complete');
var blank=document.createElement('p');blank.className='binah-blank-line';
blank.innerHTML='A resposta é <span class="binah-blank" aria-live="polite">____________</span> .';
form.insertBefore(blank,form.firstChild);
opts.forEach(function(o){var inp=o.querySelector('input');if(!inp)return;
inp.addEventListener('change',function(){var b=blank.querySelector('.binah-blank');
if(b)b.textContent=textOf(o);});});}
if(mode===2&&'speechSynthesis' in window){
var listen=document.createElement('button');listen.type='button';listen.className='binah-listen';
listen.textContent='▶ Ouvir a pergunta';listen.setAttribute('aria-label','Ouvir a pergunta e as opções em voz alta');
listen.addEventListener('click',function(){try{window.speechSynthesis.cancel();
var parts=[h2?h2.textContent.replace(/\s+/g,' ').trim():''];
opts.forEach(function(o,i){parts.push('Opção '+(i+1)+': '+textOf(o));});
var u=new SpeechSynthesisUtterance(parts.join('. '));u.lang='pt-BR';u.rate=.95;
window.speechSynthesis.speak(u);}catch(e){}});
form.parentNode.insertBefore(listen,form);}
if(mode===4&&correctOpt){
var words=textOf(correctOpt).split(/\s+/).filter(Boolean);
if(words.length>=3){
opts.forEach(function(o){o.style.display='none';});
var seq=document.createElement('div');seq.className='binah-seq';seq.setAttribute('aria-live','polite');seq.setAttribute('aria-label','Sua sequência');
var chips=document.createElement('div');chips.className='binah-chips';
var hidden=document.createElement('label');hidden.className='option';hidden.style.display='none';
hidden.innerHTML='<input type="radio" name="quiz" value="ord-ok"> '+textOf(correctOpt);
var hiddenNo=document.createElement('label');hiddenNo.className='option';hiddenNo.style.display='none';
hiddenNo.innerHTML='<input type="radio" name="quiz" value="ord-no"> sequência incorreta';
form.insertBefore(seq,submitBtn);form.insertBefore(chips,submitBtn);
form.insertBefore(hidden,submitBtn);form.insertBefore(hiddenNo,submitBtn);
form.setAttribute('data-correct','ord-ok');
form.setAttribute('data-success','✓ Correto! A resposta certa é: '+textOf(correctOpt)+'.');
var picked=[];
var sync=function(){seq.innerHTML='';
picked.forEach(function(w,i){var c=document.createElement('button');c.type='button';c.className='binah-chip in-seq';
c.textContent=w;c.setAttribute('aria-label','Remover '+w+' da sequência');
c.addEventListener('click',function(){picked.splice(i,1);sync();});seq.appendChild(c);});
Array.prototype.forEach.call(chips.children,function(c){
var used=picked.filter(function(w){return w===c.getAttribute('data-word');}).length;
var total=words.filter(function(w){return w===c.getAttribute('data-word');}).length;
c.disabled=used>=total;});
var done=picked.length===words.length;
hidden.querySelector('input').checked=done&&picked.join(' ')===words.join(' ');
hiddenNo.querySelector('input').checked=done&&picked.join(' ')!==words.join(' ');};
shuffle(words.map(function(w,i){return{w:w,i:i};})).forEach(function(o){
var c=document.createElement('button');c.type='button';c.className='binah-chip';c.textContent=o.w;
c.setAttribute('data-word',o.w);c.setAttribute('aria-label','Adicionar '+o.w);
c.addEventListener('click',function(){if(picked.length<words.length){picked.push(o.w);sync();}});
chips.appendChild(c);});
sync();}}
if(mode===5){
var PAIRS=WORDS;
var start=(idx*3)%PAIRS.length,pickedPairs=[0,1,2].map(function(i){return PAIRS[(start+i)%PAIRS.length];});
opts.forEach(function(o){o.style.display='none';});
var hint=document.createElement('p');hint.className='binah-blank-line';
hint.textContent='Combine os 3 pares para liberar a conferência.';hint.setAttribute('aria-live','polite');
var grid=document.createElement('div');grid.className='binah-pairs';
var colL=document.createElement('div');colL.className='binah-pair-col';
var colR=document.createElement('div');colR.className='binah-pair-col';
grid.appendChild(colL);grid.appendChild(colR);
var hiddenP=document.createElement('label');hiddenP.className='option';hiddenP.style.display='none';
hiddenP.innerHTML='<input type="radio" name="quiz" value="par-ok"> pares combinados';
form.insertBefore(hint,submitBtn);form.insertBefore(grid,submitBtn);form.insertBefore(hiddenP,submitBtn);
form.setAttribute('data-correct','par-ok');
form.setAttribute('data-success','✓ Correto! Você combinou: '+pickedPairs.map(function(pr){return pr[0]+' = '+pr[1];}).join('; ')+'.');
var selTerm=null,matched=0,wrongPairs=0;
var mkBtn=function(txt,side,pairIdx){var b=document.createElement('button');b.type='button';b.className='binah-pair-btn';
b.textContent=txt;b.setAttribute('data-pair',pairIdx);b.setAttribute('data-side',side);
b.setAttribute('aria-label',(side==='term'?'Termo: ':'Significado: ')+txt);
b.addEventListener('click',function(){
if(b.disabled)return;
if(side==='term'){colL.querySelectorAll('.binah-pair-btn').forEach(function(x){x.classList.remove('sel');});
selTerm=b;b.classList.add('sel');return;}
if(!selTerm){guideToast('Toque primeiro em um termo, depois no significado dele.');return;}
if(selTerm.getAttribute('data-pair')===b.getAttribute('data-pair')){
selTerm.classList.remove('sel');selTerm.classList.add('ok');selTerm.disabled=true;
b.classList.add('ok');b.disabled=true;selTerm=null;matched++;
beep('good',load().sound);
if(matched===pickedPairs.length){hiddenP.querySelector('input').checked=true;
hint.textContent='Pares combinados! Toque em conferir para ganhar o bônus.'+(wrongPairs?' Erros no caminho: '+wrongPairs+'.':' Sem errar nenhum par!');}
else hint.textContent='Isso! '+matched+' de '+pickedPairs.length+' pares combinados.';}
else{wrongPairs++;b.classList.add('wrong');var st=selTerm;
setTimeout(function(){b.classList.remove('wrong');},450);
hint.textContent='Esse significado não é de '+st.textContent+'. Tente outro.';beep('bad',load().sound);}});
return b;};
pickedPairs.forEach(function(pr,i){colL.appendChild(mkBtn(pr[0],'term',i));});
shuffle(pickedPairs.map(function(pr,i){return{pr:pr,i:i};}))
.forEach(function(o){colR.appendChild(mkBtn(o.pr[1],'meaning',o.i));});}
var result=document.getElementById('quizResult');
form.addEventListener('submit',function(e){e.preventDefault();e.stopImmediatePropagation();
var chosen=form.querySelector('input[name="quiz"]:checked');
if(!chosen){guideToast('Escolha uma resposta para jogar o quiz.');return;}
var s=load(),correctVal=form.getAttribute('data-correct');
var qEl=form.closest('.quiz-card')?form.closest('.quiz-card').querySelector('h2'):null;
var q=qEl?qEl.textContent.trim():lesson.t;
var labelOf=function(v){var inp=form.querySelector('input[value="'+v+'"]');
return inp?inp.closest('label').textContent.trim():v;};
form.querySelectorAll('.option').forEach(function(o){o.classList.remove('right','wrong');});
var rec=s.quiz[lesson.p]||{attempts:0,correct:false,firstTry:false};
if(chosen.value===correctVal){
chosen.closest('label').classList.add('right');
var first=!rec.correct;rec.attempts++;rec.correctAttempts=(rec.correctAttempts||0)+1;if(rec.attempts===1)rec.firstTry=true;rec.correct=true;s.quiz[lesson.p]=rec;
var gained=0;if(first){gained=QUIZ_XP;s.bonus+=QUIZ_XP;s.gems=(s.gems||0)+2;s.xpLog.push({at:Date.now(),xp:QUIZ_XP});}
s.mistakes.forEach(function(m){if(m.lesson===lesson.p)m.reviewed=true;});
save(s);beep('good',s.sound);render();
if(result)result.innerHTML='<div class="binah-feedback good">'+guideSVG(48)+'<div><strong>Isso aí! Resposta certa.</strong><br>'
+esc(form.getAttribute('data-success')||'')+(gained?'<br><strong>+'+gained+' XP de bônus do quiz.</strong>':'')+'</div></div>';
var steps=document.querySelectorAll('.binah-steps i');if(steps[1])steps[1].classList.add('on');
}else{
chosen.closest('label').classList.add('wrong');
rec.attempts++;s.quiz[lesson.p]=rec;
if(s.hearts>0){s.hearts--;if(s.hearts===MAX_HEARTS-1)s.heartsAt=Date.now();}
s.mistakes.push({lesson:lesson.p,q:q,chosen:labelOf(chosen.value),correct:labelOf(correctVal),at:dkey(new Date()),reviewed:false});
save(s);beep('bad',s.sound);render();
if(result)result.innerHTML='<div class="binah-feedback bad">'+guideSVG(48)+'<div><strong>Quase! -1 coração.</strong><br>A resposta certa é: <strong>'
+esc(labelOf(correctVal))+'</strong>. Guardei esse erro na sua revisão. Tente de novo, você consegue.</div></div>';
}
if(result&&result.scrollIntoView)result.scrollIntoView({behavior:'smooth',block:'nearest'});},true);}
document.addEventListener('DOMContentLoaded',function(){
var style=document.createElement('style');style.textContent=CSS;document.head.appendChild(style);
var font=document.createElement('link');font.rel='stylesheet';
font.href='https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&display=swap';
document.head.appendChild(font);
var skip=document.createElement('a');skip.className='binah-skip';skip.href='#conteudo';skip.textContent='Pular para o conteúdo';
document.body.insertBefore(skip,document.body.firstChild);
var main=document.querySelector('main,section');if(main&&!main.id)main.id='conteudo';
document.querySelectorAll('.mobile-toggle').forEach(function(b){b.setAttribute('aria-label','Abrir menu');
b.setAttribute('aria-expanded','false');b.addEventListener('click',function(){setTimeout(function(){
var open=document.querySelector('.mobile-menu.active,.mobile-menu.open,.mobile-menu.show');
b.setAttribute('aria-expanded',open?'true':'false');},50);});});
var hud=document.createElement('a');hud.className='binah-hud';hud.href=BASE+'roots/painel/dashboard.html';
hud.innerHTML='<span class="lv">1</span><span><strong class="hud-main">0 XP</strong><small class="hud-sub">0/52 fases</small><span class="binah-xpbar"><i style="width:0%"></i></span></span>';
document.body.appendChild(hud);
var lesson=currentLesson();
if(lesson){var s0=load(),st0=stats(s0),done0=isDone(s0,lesson.p);
var quizOk=s0.quiz[lesson.p]&&s0.quiz[lesson.p].correct;
var mission=document.createElement('div');mission.className='binah-mission';
mission.innerHTML='<a href="'+BASE+'roots/trilhas/trilhas.html">← Mapa</a>'+guideSVG(36)
+'<span class="binah-steps" aria-label="Etapas da missão"><i class="on"></i><i class="'+(quizOk?'on':'')+'"></i><i class="'+(done0?'on':'')+'"></i></span>'
+'<span>Ler · Quiz · Concluir</span><span class="xp">Vale '+XP+' XP</span><span data-binah-mission-hearts>'+heartsHTML(st0.hearts)+'</span>'
+'<button type="button" class="binah-sound" data-binah-sound>'+(s0.sound?'Som ligado':'Som desligado')+'</button>';
document.body.insertBefore(mission,document.body.children[1]||null);
mission.querySelector('[data-binah-sound]').addEventListener('click',function(){
var s=load();s.sound=!s.sound;save(s);this.textContent=s.sound?'Som ligado':'Som desligado';
if(s.sound)beep('good',true);});
setupQuiz(lesson);}
render();
if(!lesson)return;
var bar=document.createElement('div');bar.className='binah-bar';
var label=document.createElement('span');var btn=document.createElement('button');
btn.className='binah-btn';btn.type='button';
function sync(){var done=isDone(load(),lesson.p);
label.innerHTML=done?'Fase concluída · +'+XP+' XP garantidos.':'Termine a missão e ganhe +'+XP+' XP.';
btn.textContent=done?'Desmarcar conclusão':'Concluir fase · +'+XP+' XP';render();
var mh=document.querySelector('[data-binah-mission-hearts]');
if(mh)mh.innerHTML=heartsHTML(load().hearts);}
btn.addEventListener('click',function(){var s=load(),before=stats(s);
if(isDone(s,lesson.p)){delete s.done[lesson.p];save(s);sync();return;}
s.done[lesson.p]=dkey(new Date());s.xpLog.push({at:Date.now(),xp:XP});s.gems=(s.gems||0)+5;var tA=dkey(new Date());s.activity[tA]=s.activity[tA]||{};s.activity[tA].lessons=(s.activity[tA].lessons||0)+1;if(!s.srs[lesson.p]){var dd=new Date();dd.setDate(dd.getDate()+1);s.srs[lesson.p]={stage:0,reviews:0,due:dkey(dd)};}save(s);
var after=render();sync();beep('win',s.sound);celebrate(before,after,lesson,XP,'Fase concluída!');});
bar.appendChild(label);bar.appendChild(btn);document.body.appendChild(bar);sync();});
window.BinahGame={stats:function(){return stats(load());},lessons:LESSONS,applyA11y:applyA11y};
})();
