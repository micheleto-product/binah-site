// Binah MVP: progresso local real, sem conta e sem backend.
(function(){
  var LESSONS = ["roots/trilhas/roots/01.trilha/roots/modulo-01/roots/correntes-do-judaismo.html", "roots/trilhas/roots/01.trilha/roots/modulo-01/roots/historia-do-povo-judeu.html", "roots/trilhas/roots/01.trilha/roots/modulo-01/roots/o-que-e-judaismo.html", "roots/trilhas/roots/01.trilha/roots/modulo-01/roots/quem-sao-os-judeus.html", "roots/trilhas/roots/01.trilha/roots/modulo-02/roots/comentarios-judaicos.html", "roots/trilhas/roots/01.trilha/roots/modulo-02/roots/talmud.html", "roots/trilhas/roots/01.trilha/roots/modulo-02/roots/tanach.html", "roots/trilhas/roots/01.trilha/roots/modulo-02/roots/tora.html", "roots/trilhas/roots/01.trilha/roots/modulo-03/roots/ciclo-da-vida-judaica/ciclo-da-vida-judaica.html", "roots/trilhas/roots/01.trilha/roots/modulo-03/roots/kashrut/kashrut.html", "roots/trilhas/roots/01.trilha/roots/modulo-03/roots/shabat/shabat.html", "roots/trilhas/roots/01.trilha/roots/modulo-03/roots/tefila/tefila-oracoes.html", "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/chanuca/chanuca.html", "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/pessach/pessach.html", "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/purim/purim.html", "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/rosh-hashana/rosh-hashana.html", "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/sucot/sucot.html", "roots/trilhas/roots/01.trilha/roots/modulo-04/roots/yom-kipur/yom-kipur.html", "roots/trilhas/roots/02.trilha/roots/modulo-01/roots/01-patriarcas/patriarcas.html", "roots/trilhas/roots/02.trilha/roots/modulo-01/roots/02-exodo/exodo.html", "roots/trilhas/roots/02.trilha/roots/modulo-01/roots/03-reino-de-israel/reino-de-israel.html", "roots/trilhas/roots/02.trilha/roots/modulo-01/roots/04-primeiro-templo/primeiro-templo.html", "roots/trilhas/roots/02.trilha/roots/modulo-02/roots/destruicao-do-templo/destruicao-do-templo.html", "roots/trilhas/roots/02.trilha/roots/modulo-02/roots/periodo-helenistico/periodo-helenistico.html", "roots/trilhas/roots/02.trilha/roots/modulo-02/roots/retorno-do-exilio/retorno-do-exilio.html", "roots/trilhas/roots/02.trilha/roots/modulo-03/comunidade-judaicas/comunidades-judaicas.html", "roots/trilhas/roots/02.trilha/roots/modulo-03/expulsoes/expulsoes.html", "roots/trilhas/roots/02.trilha/roots/modulo-03/idade-media/idade-media.html", "roots/trilhas/roots/02.trilha/roots/modulo-04/criacao-de-israel/criacao-de-israel.html", "roots/trilhas/roots/02.trilha/roots/modulo-04/holocausto/holocausto.html", "roots/trilhas/roots/02.trilha/roots/modulo-04/israel-contemporaneo/israel-contemporaneo.html", "roots/trilhas/roots/02.trilha/roots/modulo-04/sionismo/sionismo.html", "roots/trilhas/roots/03.trilha/roots/modulo-01/roots/como-estudar/como-estudar.html", "roots/trilhas/roots/03.trilha/roots/modulo-01/roots/estrutura-da-tora/estrutura-da-tora.html", "roots/trilhas/roots/03.trilha/roots/modulo-01/roots/o-que-e-a-tora/o-que-e-a-tora.html", "roots/trilhas/roots/03.trilha/roots/modulo-02/roots/estudo-do-livro.html", "roots/trilhas/roots/03.trilha/roots/modulo-03/roots/shemot-estudo-do-livro.html", "roots/trilhas/roots/03.trilha/roots/modulo-04/roots/vayikra-estudo-do-livro.html", "roots/trilhas/roots/03.trilha/roots/modulo-05/roots/bamidbar-estudo-do-livro.html", "roots/trilhas/roots/03.trilha/roots/modulo-06/roots/estudo-do-livro.html", "roots/trilhas/roots/04.trilha/roots/modulo-01/roots/kipur/festas-yom-kipur.html", "roots/trilhas/roots/04.trilha/roots/modulo-01/roots/rosh-hashana/festas-rosh-hashana.html", "roots/trilhas/roots/04.trilha/roots/modulo-01/roots/sucot/festas-sucot.html", "roots/trilhas/roots/04.trilha/roots/modulo-02/roots/chanuca/chanuca.html", "roots/trilhas/roots/04.trilha/roots/modulo-02/roots/lag-baromer/lag-baomer.html", "roots/trilhas/roots/04.trilha/roots/modulo-02/roots/purim/festas-purim.html", "roots/trilhas/roots/04.trilha/roots/modulo-03/roots/pessach/biblicas-pessach.html", "roots/trilhas/roots/04.trilha/roots/modulo-03/roots/shavuot/biblicas-shavuot.html", "roots/trilhas/roots/04.trilha/roots/modulo-03/roots/sucot/biblicas-sucot.html", "roots/trilhas/roots/05.trilha/roots/modulo-01/roots/escrita/escrita.html", "roots/trilhas/roots/05.trilha/roots/modulo-01/roots/letras/letras.html", "roots/trilhas/roots/05.trilha/roots/modulo-01/roots/sons/sons.html"];
  var KEY = 'binah-progress-v1';
  function load(){ try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch(e){ return []; } }
  function save(list){ try { localStorage.setItem(KEY, JSON.stringify(list)); } catch(e){} }
  function currentPath(){
    var p = decodeURIComponent(location.pathname);
    for (var i=0;i<LESSONS.length;i++){ if (p.endsWith('/'+LESSONS[i]) || p.endsWith(LESSONS[i])) return LESSONS[i]; }
    return null;
  }
  function stats(){
    var done = load().filter(function(x){ return LESSONS.indexOf(x) >= 0; });
    return { done: done.length, total: LESSONS.length, pct: LESSONS.length ? Math.round(done.length/LESSONS.length*100) : 0 };
  }
  function render(){
    var s = stats();
    document.querySelectorAll('[data-binah-progress-percent]').forEach(function(el){ el.textContent = s.pct + '%'; });
    document.querySelectorAll('[data-binah-progress-count]').forEach(function(el){ el.textContent = s.done + ' de ' + s.total + ' lições concluídas'; });
    document.querySelectorAll('[data-binah-progress-done]').forEach(function(el){ el.textContent = s.done; });
    document.querySelectorAll('[data-binah-progress-bar]').forEach(function(el){ el.style.width = s.pct + '%'; });
  }
  document.addEventListener('DOMContentLoaded', function(){
    render();
    var path = currentPath();
    if (!path) return;
    var bar = document.createElement('div');
    bar.style.cssText = 'position:sticky;bottom:0;z-index:50;display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;padding:14px 16px;background:#101828;color:#F7F4EE;font-family:Inter,system-ui,sans-serif;border-top:2px solid #C9A44C';
    var label = document.createElement('span');
    var btn = document.createElement('button');
    btn.style.cssText = 'cursor:pointer;border:0;border-radius:999px;padding:10px 18px;background:#C9A44C;color:#101828;font-weight:700;font-size:15px';
    function sync(){
      var done = load().indexOf(path) >= 0;
      label.textContent = done ? 'Lição concluída neste aparelho.' : 'Terminou esta lição?';
      btn.textContent = done ? 'Desmarcar conclusão' : 'Marcar como concluída';
      render();
    }
    btn.addEventListener('click', function(){
      var list = load(); var i = list.indexOf(path);
      if (i >= 0) list.splice(i,1); else list.push(path);
      save(list); sync();
    });
    bar.appendChild(label); bar.appendChild(btn);
    document.body.appendChild(bar);
    sync();
  });
})();
