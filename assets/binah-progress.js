// Binah: jornada gamificada com progresso real local. Sem conta, sem backend, sem números fictícios.
(function(){
'use strict';
var LESSONS=[{"p": "roots/trilhas/roots/01.trilha/roots/modulo-01/roots/o-que-e-judaismo.html", "t": "O que é Judaísmo", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-01/roots/quem-sao-os-judeus.html", "t": "Quem são os Judeus", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-01/roots/historia-do-povo-judeu.html", "t": "História do Povo Judeu", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-01/roots/correntes-do-judaismo.html", "t": "Correntes do Judaísmo", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-02/roots/tora.html", "t": "Torá", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-02/roots/tanach.html", "t": "Tanach", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-02/roots/talmud.html", "t": "Talmud", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-02/roots/comentarios-judaicos.html", "t": "Comentários Judaicos", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-03/roots/shabat/shabat.html", "t": "Shabat", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-03/roots/tefila/tefila-oracoes.html", "t": "Tefilá (Orações)", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-03/roots/kashrut/kashrut.html", "t": "Kashrut", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-03/roots/ciclo-da-vida-judaica/ciclo-da-vida-judaica.html", "t": "Ciclo da Vida Judaica", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/rosh-hashana/rosh-hashana.html", "t": "Rosh Hashaná", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/yom-kipur/yom-kipur.html", "t": "Yom Kipur", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/sucot/sucot.html", "t": "Sucot", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/chanuca/chanuca.html", "t": "Chanucá", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/purim/purim.html", "t": "Purim", "tr": "1"}, {"p": "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/pessach/pessach.html", "t": "Pessach", "tr": "1"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-01/roots/01-patriarcas/patriarcas.html", "t": "Patriarcas", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-01/roots/02-exodo/exodo.html", "t": "Êxodo", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-01/roots/03-reino-de-israel/reino-de-israel.html", "t": "Reino de Israel", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-01/roots/04-primeiro-templo/primeiro-templo.html", "t": "Primeiro Templo", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-02/roots/destruicao-do-templo/destruicao-do-templo.html", "t": "Destruição do Templo", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-02/roots/periodo-helenistico/periodo-helenistico.html", "t": "Período Helenístico", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-02/roots/retorno-do-exilio/retorno-do-exilio.html", "t": "Retorno do Exílio", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-03/comunidade-judaicas/comunidades-judaicas.html", "t": "Comunidades Judaicas", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-03/expulsoes/expulsoes.html", "t": "Expulsões", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-03/idade-media/idade-media.html", "t": "Idade Média", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-04/criacao-de-israel/criacao-de-israel.html", "t": "Criação de Israel", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-04/holocausto/holocausto.html", "t": "Holocausto", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-04/israel-contemporaneo/israel-contemporaneo.html", "t": "Israel Contemporâneo", "tr": "2"}, {"p": "roots/trilhas/roots/02.trilha/roots/modulo-04/sionismo/sionismo.html", "t": "Sionismo", "tr": "2"}, {"p": "roots/trilhas/roots/03.trilha/roots/modulo-01/roots/como-estudar/como-estudar.html", "t": "Como Estudar", "tr": "3"}, {"p": "roots/trilhas/roots/03.trilha/roots/modulo-01/roots/estrutura-da-tora/estrutura-da-tora.html", "t": "Estrutura da Torá", "tr": "3"}, {"p": "roots/trilhas/roots/03.trilha/roots/modulo-01/roots/o-que-e-a-tora/o-que-e-a-tora.html", "t": "O que é a Torá", "tr": "3"}, {"p": "roots/trilhas/roots/03.trilha/roots/modulo-02/roots/estudo-do-livro.html", "t": "Bereshit — Estudo do Livro", "tr": "3"}, {"p": "roots/trilhas/roots/03.trilha/roots/modulo-03/roots/shemot-estudo-do-livro.html", "t": "Shemot — Estudo do Livro", "tr": "3"}, {"p": "roots/trilhas/roots/03.trilha/roots/modulo-04/roots/vayikra-estudo-do-livro.html", "t": "Vayikra — Estudo do Livro", "tr": "3"}, {"p": "roots/trilhas/roots/03.trilha/roots/modulo-05/roots/bamidbar-estudo-do-livro.html", "t": "Bamidbar — Estudo do Livro", "tr": "3"}, {"p": "roots/trilhas/roots/03.trilha/roots/modulo-06/roots/estudo-do-livro.html", "t": "Devarim — Estudo do Livro", "tr": "3"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-01/roots/kipur/festas-yom-kipur.html", "t": "Yom Kipur — Festas Judaicas", "tr": "4"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-01/roots/rosh-hashana/festas-rosh-hashana.html", "t": "Rosh Hashaná — Festas Judaicas", "tr": "4"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-01/roots/sucot/festas-sucot.html", "t": "Sucot — Festas Judaicas", "tr": "4"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-02/roots/chanuca/chanuca.html", "t": "Chanucá — Festas Históricas", "tr": "4"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-02/roots/lag-baromer/lag-baomer.html", "t": "Lag BaOmer — Festas Históricas", "tr": "4"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-02/roots/purim/festas-purim.html", "t": "Purim — Festas Históricas", "tr": "4"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-03/roots/pessach/biblicas-pessach.html", "t": "Pessach — Festas Bíblicas", "tr": "4"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-03/roots/shavuot/biblicas-shavuot.html", "t": "Shavuot — Festas Bíblicas", "tr": "4"}, {"p": "roots/trilhas/roots/04.trilha/roots/modulo-03/roots/sucot/biblicas-sucot.html", "t": "Sucot — Festas Bíblicas", "tr": "4"}, {"p": "roots/trilhas/roots/05.trilha/roots/modulo-01/roots/escrita/escrita.html", "t": "Escrita — Alef-Bet", "tr": "5"}, {"p": "roots/trilhas/roots/05.trilha/roots/modulo-01/roots/letras/letras.html", "t": "Letras — Alef-Bet", "tr": "5"}, {"p": "roots/trilhas/roots/05.trilha/roots/modulo-01/roots/sons/sons.html", "t": "Sons — Alef-Bet", "tr": "5"}];
var TRAILS={'01':'Introdução ao Judaísmo','02':'História Judaica','03':'Torá','04':'Festas Judaicas','05':'Hebraico Básico'};
var XP=20,KEY='binah-progress-v2',OLD='binah-progress-v1';
var LEVELS=[{n:1,name:'Curioso',xp:0},{n:2,name:'Explorador',xp:100},{n:3,name:'Estudante',xp:260},{n:4,name:'Leitor',xp:460},{n:5,name:'Conhecedor',xp:700},{n:6,name:'Sábio em formação',xp:1040}];
var BASE='';var se=document.currentScript;
if(se&&se.getAttribute('src')){var src=se.getAttribute('src');BASE=src.slice(0,src.indexOf('assets/binah-progress.js'));}
function pad(n){return String(n).padStart(2,'0');}
function dkey(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function load(){try{var r=JSON.parse(localStorage.getItem(KEY));if(r&&r.done)return r;
var o=JSON.parse(localStorage.getItem(OLD));if(Array.isArray(o)){var done={};o.forEach(function(p){done[p]=null;});
var m={done:done};localStorage.setItem(KEY,JSON.stringify(m));return m;}}catch(e){}return{done:{}};}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){}}
function isDone(s,p){return Object.prototype.hasOwnProperty.call(s.done,p);}
function streak(s){var days={};Object.keys(s.done).forEach(function(p){if(s.done[p])days[s.done[p]]=1;});
var d=new Date();if(!days[dkey(d)])d.setDate(d.getDate()-1);var n=0;while(days[dkey(d)]){n++;d.setDate(d.getDate()-1);}return n;}
function levelFor(xp){var cur=LEVELS[0],next=null;for(var i=0;i<LEVELS.length;i++){if(xp>=LEVELS[i].xp)cur=LEVELS[i];else{next=LEVELS[i];break;}}
return{cur:cur,next:next,pct:next?Math.round((xp-cur.xp)/(next.xp-cur.xp)*100):100};}
function trailStats(s,tr){var all=LESSONS.filter(function(l){return l.tr===tr;});
var done=all.filter(function(l){return isDone(s,l.p);});
return{done:done.length,total:all.length,pct:all.length?Math.round(done.length/all.length*100):0};}
function achievements(s){var done=LESSONS.filter(function(l){return isDone(s,l.p);}).length,st=streak(s),xp=done*XP;
var list=[{icon:'◆',name:'Primeiro passo',desc:'Conclua sua primeira lição',ok:done>=1},
{icon:'●',name:'Pegando o ritmo',desc:'Conclua 5 lições',ok:done>=5},
{icon:'▲',name:'Dez fases',desc:'Conclua 10 lições',ok:done>=10},
{icon:'◐',name:'Meio do caminho',desc:'Conclua 26 lições',ok:done>=26},
{icon:'★',name:'Jornada completa',desc:'Conclua as 52 lições',ok:done>=52},
{icon:'◑',name:'Sequência de 3 dias',desc:'Estude em 3 dias seguidos',ok:st>=3},
{icon:'◕',name:'Sequência de 7 dias',desc:'Estude em 7 dias seguidos',ok:st>=7},
{icon:'⬢',name:'Nível Estudante',desc:'Alcance o nível 3',ok:levelFor(xp).cur.n>=3}];
Object.keys(TRAILS).forEach(function(tr){var t=trailStats(s,tr);
list.push({icon:'✦',name:'Trilha completa',desc:'Complete '+TRAILS[tr],ok:t.total>0&&t.done===t.total});});
return list;}
function stats(s){var done=LESSONS.filter(function(l){return isDone(s,l.p);}).length,xp=done*XP;
var next=LESSONS.filter(function(l){return !isDone(s,l.p);})[0]||null;var ach=achievements(s);
return{done:done,total:LESSONS.length,pct:Math.round(done/LESSONS.length*100),xp:xp,level:levelFor(xp),
streak:streak(s),next:next,ach:ach,achDone:ach.filter(function(a){return a.ok;}).length};}
function currentLesson(){var p=decodeURIComponent(location.pathname);
for(var i=0;i<LESSONS.length;i++)if(p.endsWith('/'+LESSONS[i].p))return LESSONS[i];return null;}
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var CSS=[
'.binah-hud{position:fixed;left:12px;bottom:12px;z-index:60;display:flex;gap:10px;align-items:center;background:rgba(16,24,40,.96);color:#F7F4EE;border:1px solid rgba(201,164,76,.55);border-radius:999px;padding:8px 14px 8px 8px;font-family:Inter,system-ui,sans-serif;box-shadow:0 12px 32px rgba(0,0,0,.35);text-decoration:none}',
'.binah-hud:focus-visible,.binah-node:focus-visible,.binah-btn:focus-visible{outline:3px solid #C9A44C;outline-offset:3px}',
'.binah-hud .lv{width:38px;height:38px;border-radius:50%;background:#C9A44C;color:#101828;display:grid;place-items:center;font-family:"Space Grotesk",sans-serif;font-weight:700}',
'.binah-hud small{display:block;color:#CFC7B4;font-size:11px}.binah-hud strong{font-size:14px}',
'.binah-xpbar{display:block;width:92px;height:6px;background:rgba(247,244,238,.22);border-radius:99px;overflow:hidden;margin-top:4px}',
'.binah-xpbar i{display:block;height:100%;background:linear-gradient(90deg,#C9A44C,#E8CF8F);transition:width .8s ease}',
'.binah-map{position:relative;display:flex;flex-direction:column;gap:6px;padding:10px 0;font-family:Inter,system-ui,sans-serif}',
'.binah-map:before{content:"";position:absolute;left:50%;top:8px;bottom:8px;width:4px;transform:translateX(-50%);background:repeating-linear-gradient(180deg,rgba(201,164,76,.65) 0 8px,transparent 8px 16px);border-radius:99px}',
'.binah-node{position:relative;z-index:1;display:flex;align-items:center;gap:12px;width:min(430px,92%);text-decoration:none;color:inherit;padding:6px 0}',
'.binah-node:nth-child(odd){align-self:flex-start;flex-direction:row-reverse;text-align:right}',
'.binah-node:nth-child(even){align-self:flex-end}',
'.binah-dot{flex:0 0 auto;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-family:"Space Grotesk",sans-serif;font-weight:700;background:#232B3A;color:#9AA3B2;border:3px solid #39445A;box-shadow:0 6px 0 rgba(0,0,0,.35);transition:transform .2s ease}',
'.binah-node:hover .binah-dot{transform:translateY(-3px) scale(1.05)}',
'.binah-node.done .binah-dot{background:#C9A44C;color:#101828;border-color:#E8CF8F}',
'.binah-node.current .binah-dot{background:#F7F4EE;color:#101828;border-color:#C9A44C;animation:binahPulse 1.6s ease-in-out infinite}',
'@keyframes binahPulse{0%,100%{box-shadow:0 6px 0 rgba(0,0,0,.35),0 0 0 0 rgba(201,164,76,.55)}50%{box-shadow:0 6px 0 rgba(0,0,0,.35),0 0 0 14px rgba(201,164,76,0)}}',
'.binah-node .lbl{background:rgba(16,24,40,.92);color:#F7F4EE;border:1px solid rgba(201,164,76,.35);border-radius:14px;padding:9px 13px;max-width:300px}',
'.binah-node .lbl strong{display:block;font-size:14px}.binah-node .lbl small{color:#CFC7B4;font-size:12px}',
'.binah-node.current .lbl{border-color:#C9A44C}.binah-node.todo{opacity:.78}',
'.binah-trail-head{position:relative;z-index:1;align-self:center;background:#101828;color:#E8CF8F;border:1px solid #C9A44C;border-radius:999px;padding:8px 18px;font-family:"Space Grotesk",sans-serif;font-weight:700;margin:18px 0 8px;text-align:center}',
'.binah-ach{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;font-family:Inter,system-ui,sans-serif}',
'.binah-ach .card{border:1px solid rgba(201,164,76,.35);border-radius:18px;padding:16px;background:rgba(16,24,40,.92);color:#F7F4EE;opacity:.55;filter:grayscale(.6)}',
'.binah-ach .card.ok{opacity:1;filter:none;border-color:#C9A44C}',
'.binah-ach .ic{font-size:26px;color:#C9A44C}.binah-ach strong{display:block;margin:6px 0 4px}.binah-ach small{color:#CFC7B4;line-height:1.4;display:block}',
'.binah-bar{position:sticky;bottom:0;z-index:55;display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap;padding:14px 16px;background:rgba(16,24,40,.97);color:#F7F4EE;font-family:Inter,system-ui,sans-serif;border-top:2px solid #C9A44C;text-align:center}',
'.binah-btn{cursor:pointer;border:0;border-radius:999px;padding:12px 22px;background:#C9A44C;color:#101828;font-weight:700;font-size:15px;box-shadow:0 4px 0 #8A6D2B;transition:transform .15s ease;text-decoration:none;display:inline-block;font-family:Inter,system-ui,sans-serif}',
'.binah-btn:hover{transform:translateY(-2px)}.binah-btn:active{transform:translateY(2px);box-shadow:none}',
'.binah-btn.ghost{background:transparent;color:#F7F4EE;border:1px solid rgba(247,244,238,.5);box-shadow:none}',
'.binah-toast{position:fixed;inset:0;z-index:80;display:grid;place-items:center;background:rgba(8,12,20,.55);font-family:Inter,system-ui,sans-serif;padding:18px;overflow:hidden}',
'.binah-toast .box{background:#101828;color:#F7F4EE;border:2px solid #C9A44C;border-radius:26px;padding:30px 28px;text-align:center;max-width:420px;width:100%;animation:binahPop .35s ease}',
'@keyframes binahPop{from{transform:scale(.85);opacity:0}to{transform:scale(1);opacity:1}}',
'.binah-toast .xp{font-family:"Space Grotesk",sans-serif;font-size:44px;font-weight:700;color:#E8CF8F;animation:binahFloat 1.2s ease-in-out infinite}',
'@keyframes binahFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}',
'.binah-toast h2{font-family:"Space Grotesk",sans-serif;margin:8px 0}.binah-toast p{color:#CFC7B4;line-height:1.5}',
'.binah-toast .row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px}',
'.binah-confetti{position:absolute;top:-8px;width:9px;height:14px;border-radius:2px;animation:binahFall 1.6s ease-in forwards}',
'@keyframes binahFall{to{transform:translateY(105vh) rotate(560deg);opacity:0}}',
'a.btn-primary,a.btn-secondary{display:inline-flex;align-items:center;justify-content:center;min-height:44px;text-decoration:none;text-align:center;cursor:pointer}',
'a:focus-visible,button:focus-visible{outline:3px solid #C9A44C;outline-offset:3px}',
'.binah-skip{position:absolute;left:-9999px;top:8px;z-index:100;background:#C9A44C;color:#101828;padding:10px 16px;border-radius:99px;font-family:Inter,sans-serif;font-weight:700}',
'.binah-skip:focus{left:8px}',
'@media(max-width:640px){.binah-hud{left:8px;bottom:8px}.binah-xpbar{width:64px}.binah-node{width:96%}.binah-dot{width:46px;height:46px}.binah-node .lbl{max-width:62vw}.binah-bar{padding-bottom:88px}}',
'@media(prefers-reduced-motion:reduce){.binah-node.current .binah-dot,.binah-toast .xp,.binah-confetti{animation:none}.binah-xpbar i{transition:none}}'
].join('\n');
function nodeHTML(l,s,st){var state=isDone(s,l.p)?'done':(st.next&&st.next.p===l.p?'current':'todo');
var icon=state==='done'?'✓':state==='current'?'▶':String(LESSONS.indexOf(l)+1);
var sub=TRAILS[l.tr]+' · '+(state==='done'?'Concluída · +'+XP+' XP':state==='current'?'Sua próxima fase · vale '+XP+' XP':'A seguir · vale '+XP+' XP');
return '<a class="binah-node '+state+'" href="'+BASE+esc(l.p)+'" aria-label="'+esc(l.t)+' — '+esc(sub)+'"><span class="binah-dot" aria-hidden="true">'+icon+'</span><span class="lbl"><strong>'+esc(l.t)+'</strong><small>'+esc(sub)+'</small></span></a>';}
function renderMap(el,s,st,mini){var html='',last=null,items=LESSONS;
if(mini){var idx=st.next?LESSONS.indexOf(st.next):LESSONS.length-1;items=LESSONS.slice(Math.max(0,idx-2),Math.min(LESSONS.length,idx+5));}
items.forEach(function(l){if(!mini&&l.tr!==last){last=l.tr;var t=trailStats(s,l.tr);
html+='<div class="binah-trail-head">'+esc(TRAILS[l.tr])+' · '+t.done+'/'+t.total+'</div>';}html+=nodeHTML(l,s,st);});
if(!mini)html+='<div class="binah-trail-head">Conversão ao Judaísmo · Em breve</div>';el.innerHTML=html;}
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
hud.querySelector('.hud-main').textContent=st.xp+' XP · '+st.level.cur.name;
hud.querySelector('.hud-sub').textContent=st.done+'/'+st.total+' fases · '+st.streak+(st.streak===1?' dia':' dias')+' de sequência';
hud.querySelector('.binah-xpbar i').style.width=st.level.pct+'%';
hud.setAttribute('aria-label','Seu progresso: nível '+st.level.cur.n+', '+st.xp+' XP, '+st.done+' de '+st.total+' lições. Abrir progresso');}
return st;}
function celebrate(before,after,lesson){
var newAch=after.ach.filter(function(a,i){return a.ok&&!before.ach[i].ok;});
var leveled=after.level.cur.n>before.level.cur.n;
var wrap=document.createElement('div');wrap.className='binah-toast';wrap.setAttribute('role','dialog');
wrap.setAttribute('aria-modal','true');wrap.setAttribute('aria-label','Lição concluída');
var colors=['#C9A44C','#E8CF8F','#F7F4EE','#8A9485'],conf='';
for(var i=0;i<36;i++)conf+='<span class="binah-confetti" style="left:'+(Math.random()*100)+'%;background:'+colors[i%4]+';animation-delay:'+(Math.random()*.5)+'s"></span>';
wrap.innerHTML=conf+'<div class="box"><div class="xp">+'+XP+' XP</div><h2>Fase concluída</h2><p>'+esc(lesson.t)+' entrou para a sua jornada.'+
(leveled?'<br><strong>Você subiu para o nível '+after.level.cur.n+' · '+esc(after.level.cur.name)+'.</strong>':'')+
(newAch.length?'<br>Conquista desbloqueada: <strong>'+newAch.map(function(a){return esc(a.name);}).join(', ')+'</strong>.':'')+
'<br>'+after.done+' de '+after.total+' fases · '+after.xp+' XP · sequência de '+after.streak+(after.streak===1?' dia':' dias')+'.</p>'+
'<div class="row">'+(after.next?'<a class="binah-btn" href="'+BASE+esc(after.next.p)+'">Próximo desafio: '+esc(after.next.t)+'</a>':'')+
'<button class="binah-btn ghost" type="button">Continuar aqui</button></div></div>';
document.body.appendChild(wrap);
var close=function(){wrap.remove();};
wrap.querySelector('button').addEventListener('click',close);
wrap.addEventListener('click',function(e){if(e.target===wrap)close();});
document.addEventListener('keydown',function k(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',k);}});
var f=wrap.querySelector('a,button');if(f)f.focus();}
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
document.body.appendChild(hud);render();
var lesson=currentLesson();if(!lesson)return;
var bar=document.createElement('div');bar.className='binah-bar';
var label=document.createElement('span');var btn=document.createElement('button');
btn.className='binah-btn';btn.type='button';
function sync(){var done=isDone(load(),lesson.p);
label.textContent=done?'Fase concluída · +'+XP+' XP garantidos.':'Conclua esta fase e ganhe +'+XP+' XP.';
btn.textContent=done?'Desmarcar conclusão':'Concluir fase · +'+XP+' XP';render();}
btn.addEventListener('click',function(){var s=load(),before=stats(s);
if(isDone(s,lesson.p)){delete s.done[lesson.p];save(s);sync();return;}
s.done[lesson.p]=dkey(new Date());save(s);var after=render();sync();celebrate(before,after,lesson);});
bar.appendChild(label);bar.appendChild(btn);document.body.appendChild(bar);sync();});
window.BinahGame={stats:function(){return stats(load());},lessons:LESSONS};
})();
