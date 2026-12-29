/* Binah app: PWA instalável, onboarding de primeira visita e lembretes
   locais opt-in. Tudo neste aparelho (localStorage), sem conta e sem
   servidor. Consulta a chave de progresso do jogo
   (binah-progress-v4, com reserva para a v3) para não incomodar com
   lembrete à toa e para exportar/importar backup do progresso.
   Complementa assets/binah-progress.js. */
(function () {
  'use strict';

  var PREFS_KEY = 'binah-app-v1';
  var PROGRESS_KEY = 'binah-progress-v4';
  var PROGRESS_KEY_OLD = 'binah-progress-v3';
  var INSTALL_DISMISS_DAYS = 14;
  var DEFAULT_REMINDER_TIME = '19:00';

  var GOALS = [
    { id: 'fundamentos', label: 'Entender os fundamentos', hint: 'Começar do zero, com calma e na ordem certa.', trail: 'roots/trilhas/roots/01.trilha/introducao-judaismo.html' },
    { id: 'historia', label: 'Conhecer a história', hint: 'Do povo judeu antigo até os dias de hoje.', trail: 'roots/trilhas/roots/02.trilha/historia-judaica.html' },
    { id: 'tora-festas', label: 'Estudar Torá e festas', hint: 'Os cinco livros e o sentido de cada festa.', trail: 'roots/trilhas/roots/03.trilha/tora.html' },
    { id: 'hebraico', label: 'Aprender hebraico', hint: 'Letras, sons e escrita do Alef-Bet.', trail: 'roots/trilhas/roots/05.trilha/hebraico.html' }
  ];
  var LEVELS = [
    { id: 'iniciante', label: 'Estou começando agora', hint: 'Quero o caminho guiado desde a primeira fase.' },
    { id: 'algum-conhecimento', label: 'Já sei um pouco', hint: 'Conheço o básico e quero organizar o que sei.' },
    { id: 'intermediario', label: 'Tenho base intermediária', hint: 'Quero aprofundar e preencher lacunas.' },
    { id: 'avancado', label: 'Já estudo há tempos', hint: 'Quero revisar, testar e manter a sequência.' }
  ];

  /* Prefixo até a raiz do site, a partir do src deste script
     (mesmo truque do binah-progress.js, para funcionar em qualquer página). */
  var BASE = '';
  var scriptEl = document.currentScript;
  if (scriptEl && scriptEl.getAttribute('src')) {
    var src = scriptEl.getAttribute('src');
    var marker = 'assets/binah-app.js';
    var at = src.indexOf(marker);
    if (at >= 0) BASE = src.slice(0, at);
  }

  function pad(n) { return String(n).padStart(2, '0'); }
  function todayKey(date) {
    var d = date || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function validTime(value) {
    return typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
  }
  function labelOf(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i].label;
    return '';
  }
  function goalTrail(id) {
    for (var i = 0; i < GOALS.length; i++) if (GOALS[i].id === id) return GOALS[i].trail;
    return 'roots/trilhas/trilhas.html';
  }

  /* ---------------- Preferências locais ---------------- */
  function defaultPrefs() {
    return {
      onboarding: { done: false, skipped: false, goal: '', level: '', completedAt: '' },
      reminder: { enabled: false, time: DEFAULT_REMINDER_TIME, lastShownDate: '' },
      install: { dismissedAt: 0 },
      accessibility: { font: 100, contrast: false, motion: false }
    };
  }
  function loadPrefs() {
    var prefs = defaultPrefs();
    try {
      var raw = JSON.parse(localStorage.getItem(PREFS_KEY));
      if (raw && typeof raw === 'object') {
        if (raw.onboarding) prefs.onboarding = Object.assign(prefs.onboarding, raw.onboarding);
        if (raw.reminder) prefs.reminder = Object.assign(prefs.reminder, raw.reminder);
        if (raw.install) prefs.install = Object.assign(prefs.install, raw.install);
        if (raw.accessibility) prefs.accessibility = Object.assign(prefs.accessibility, raw.accessibility);
      }
    } catch (e) { /* localStorage indisponível: segue com padrões em memória */ }
    if (!validTime(prefs.reminder.time)) prefs.reminder.time = DEFAULT_REMINDER_TIME;
    return prefs;
  }
  var prefs = loadPrefs();
  function savePrefs() {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (e) { /* sem persistência */ }
  }

  function readProgress() {
    try {
      var current = JSON.parse(localStorage.getItem(PROGRESS_KEY));
      if (current && current.done) return current;
      var old = JSON.parse(localStorage.getItem(PROGRESS_KEY_OLD));
      return old && old.done ? old : null;
    } catch (e) {
      return null;
    }
  }
  function studiedToday() {
    var progress = readProgress();
    if (!progress) return false;
    var today = todayKey();
    if (progress.activity && progress.activity[today]) return true;
    return Object.keys(progress.done).some(function (path) { return progress.done[path] === today; });
  }

  /* ---------------- Backup do progresso ----------------
     Sem conta e sem servidor: o backup é um arquivo JSON que a pessoa
     guarda onde quiser e importa em outro aparelho. A importação só
     aceita o formato da Binah, valida campo a campo e nunca executa
     nada do arquivo. */
  function isPlainObject(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function safeKey(k) { return k !== '__proto__' && k !== 'constructor' && k !== 'prototype'; }
  function clampNum(v, min, max, fallback) {
    var n = Number(v);
    return isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
  }
  function cleanMap(v, valueOk, maxEntries) {
    var out = {};
    if (!isPlainObject(v)) return out;
    Object.keys(v).slice(0, maxEntries).forEach(function (k) {
      if (safeKey(k) && k.length <= 300 && valueOk(v[k])) out[k] = v[k];
    });
    return out;
  }
  function sanitizeProgress(raw) {
    if (!isPlainObject(raw) || !isPlainObject(raw.done)) return null;
    var dateOk = function (v) { return v === null || (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)); };
    var anyObj = function (v) { return isPlainObject(v) || v === true; };
    return {
      done: cleanMap(raw.done, dateOk, 200),
      bonus: clampNum(raw.bonus, 0, 100000, 0),
      hearts: clampNum(raw.hearts, 0, 5, 5),
      heartsAt: clampNum(raw.heartsAt, 0, 4102444800000, Date.now()),
      chests: cleanMap(raw.chests, function (v) { return !!v; }, 100),
      mistakes: Array.isArray(raw.mistakes) ? raw.mistakes.filter(isPlainObject).slice(0, 200) : [],
      quiz: cleanMap(raw.quiz, isPlainObject, 200),
      sound: raw.sound !== false,
      xpLog: Array.isArray(raw.xpLog) ? raw.xpLog.filter(function (e) {
        return isPlainObject(e) && isFinite(Number(e.at)) && isFinite(Number(e.xp));
      }).slice(0, 1000) : [],
      gems: clampNum(raw.gems, 0, 100000, 0),
      missions: cleanMap(raw.missions, function (v) { return !!v; }, 400),
      srs: cleanMap(raw.srs, isPlainObject, 200),
      freezes: clampNum(raw.freezes, 0, 100, 0),
      frozenDays: cleanMap(raw.frozenDays, function (v) { return !!v; }, 400),
      dailyGoal: clampNum(raw.dailyGoal, 5, 200, 20),
      activity: cleanMap(raw.activity, anyObj, 400)
    };
  }
  function buildBackup() {
    return {
      app: 'binah',
      backupVersion: 1,
      exportedAt: new Date().toISOString(),
      progress: sanitizeProgress(readProgress() || { done: {} }),
      preferences: JSON.parse(JSON.stringify(prefs))
    };
  }
  function parseBackup(text) {
    var raw;
    try { raw = JSON.parse(text); } catch (e) { return null; }
    if (!isPlainObject(raw) || raw.app !== 'binah' || raw.backupVersion !== 1) return null;
    var progress = sanitizeProgress(raw.progress);
    if (!progress) return null;
    return { progress: progress, preferences: isPlainObject(raw.preferences) ? raw.preferences : null };
  }
  function exportBackup() {
    var backup = buildBackup();
    var blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'binah-backup-' + todayKey() + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    var phases = Object.keys(backup.progress.done).length;
    toast('Backup baixado com ' + phases + (phases === 1 ? ' fase' : ' fases') +
      '. Guarde o arquivo: com ele você restaura sua jornada em outro aparelho.');
    announce('Backup do progresso baixado.');
  }
  function importBackupFile(file) {
    if (!file) return;
    if (file.size > 1024 * 1024) { toast('Esse arquivo é grande demais para ser um backup da Binah.'); return; }
    file.text().then(function (text) {
      var parsed = parseBackup(text);
      if (!parsed) { toast('Arquivo não reconhecido. Escolha um backup exportado pela Binah.'); return; }
      var phases = Object.keys(parsed.progress.done).length;
      var ok = window.confirm('Restaurar backup com ' + phases + (phases === 1 ? ' fase concluída' : ' fases concluídas') +
        '? Isso substitui o progresso atual deste aparelho.');
      if (!ok) return;
      try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(parsed.progress));
        if (parsed.preferences) {
          var merged = defaultPrefs();
          ['onboarding', 'reminder', 'install', 'accessibility'].forEach(function (k) {
            if (isPlainObject(parsed.preferences[k])) Object.assign(merged[k], parsed.preferences[k]);
          });
          if (!validTime(merged.reminder.time)) merged.reminder.time = DEFAULT_REMINDER_TIME;
          prefs = merged;
          savePrefs();
        }
      } catch (e) {
        toast('Não foi possível salvar neste aparelho. Tente de novo.');
        return;
      }
      toast('Progresso restaurado! Recarregando sua jornada...');
      announce('Progresso restaurado.');
      window.setTimeout(function () { window.location.reload(); }, 700);
    }).catch(function () { toast('Não consegui ler esse arquivo. Tente de novo.'); });
  }

  /* ---------------- Avisos acessíveis ---------------- */
  var liveRegion = null;
  var toastTimer = null;
  function ensureLiveRegion() {
    if (liveRegion) return liveRegion;
    liveRegion = document.createElement('div');
    liveRegion.className = 'binah-app-sr-only';
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('role', 'status');
    document.body.appendChild(liveRegion);
    return liveRegion;
  }
  function announce(message) {
    var region = ensureLiveRegion();
    region.textContent = '';
    window.setTimeout(function () { region.textContent = message; }, 40);
  }
  function dismissToast() {
    var old = document.querySelector('.binah-app-toast');
    if (old) old.remove();
    if (toastTimer) { window.clearTimeout(toastTimer); toastTimer = null; }
  }
  /* actions: [{ label, handler }] — sem ações, o aviso some sozinho. */
  function toast(message, actions) {
    dismissToast();
    var box = document.createElement('div');
    box.className = 'binah-app-toast';
    box.setAttribute('role', 'status');
    var text = document.createElement('p');
    text.textContent = message;
    box.appendChild(text);
    if (actions && actions.length) {
      var wrap = document.createElement('div');
      wrap.className = 'binah-app-toast-actions';
      actions.forEach(function (action) {
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'binah-app-btn small' + (action.ghost ? ' ghost' : '');
        button.textContent = action.label;
        button.addEventListener('click', function () {
          dismissToast();
          if (action.handler) action.handler();
        });
        wrap.appendChild(button);
      });
      box.appendChild(wrap);
    }
    document.body.appendChild(box);
    announce(message);
    if (!actions || !actions.length) {
      toastTimer = window.setTimeout(dismissToast, 7000);
    }
    return box;
  }

  /* ---------------- Instalação (PWA) ---------------- */
  var deferredInstallPrompt = null;
  var installButton = null;

  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
  }
  function isIOS() {
    return /iphone|ipad|ipod/i.test(window.navigator.userAgent) ||
      (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
  }
  function installDismissedRecently() {
    if (!prefs.install.dismissedAt) return false;
    return Date.now() - prefs.install.dismissedAt < INSTALL_DISMISS_DAYS * 864e5;
  }
  function canOfferInstall() {
    if (isStandalone() || installDismissedRecently()) return false;
    return Boolean(deferredInstallPrompt) || isIOS();
  }
  function refreshInstallButton() {
    if (!installButton) return;
    installButton.hidden = !canOfferInstall();
  }
  function createInstallButton() {
    if (installButton) return;
    installButton = document.createElement('button');
    installButton.type = 'button';
    installButton.className = 'binah-install';
    installButton.hidden = true;
    installButton.setAttribute('aria-label', 'Instalar o app Binah neste aparelho');
    var mark = document.createElement('span');
    mark.className = 'binah-install-mark';
    mark.setAttribute('aria-hidden', 'true');
    mark.textContent = 'ב';
    var label = document.createElement('span');
    label.textContent = 'Instalar app';
    installButton.appendChild(mark);
    installButton.appendChild(label);
    installButton.addEventListener('click', function () { promptInstall(); });
    document.body.appendChild(installButton);
    refreshInstallButton();
  }
  function promptInstall() {
    if (isStandalone()) {
      toast('A Binah já está instalada neste aparelho.');
      return Promise.resolve('installed');
    }
    if (deferredInstallPrompt) {
      var promptEvent = deferredInstallPrompt;
      deferredInstallPrompt = null;
      refreshInstallButton();
      promptEvent.prompt();
      return promptEvent.userChoice.then(function (choice) {
        if (choice && choice.outcome === 'accepted') {
          toast('Instalando a Binah… Ela vai aparecer na sua tela inicial.');
        } else {
          prefs.install.dismissedAt = Date.now();
          savePrefs();
          refreshInstallButton();
          renderSettings();
        }
        return choice ? choice.outcome : 'dismissed';
      }).catch(function () { return 'dismissed'; });
    }
    if (isIOS()) {
      toast('Para instalar no iPhone ou iPad: toque em Compartilhar e depois em “Adicionar à Tela de Início”.', [
        { label: 'Entendi', handler: function () {} },
        {
          label: 'Não mostrar de novo', ghost: true, handler: function () {
            prefs.install.dismissedAt = Date.now();
            savePrefs();
            refreshInstallButton();
            renderSettings();
          }
        }
      ]);
      return Promise.resolve('ios-instructions');
    }
    toast('Para instalar, abra o menu do navegador e escolha “Instalar app” ou “Adicionar à tela inicial”.');
    return Promise.resolve('unavailable');
  }
  window.addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    deferredInstallPrompt = event;
    refreshInstallButton();
    renderSettings();
  });
  window.addEventListener('appinstalled', function () {
    deferredInstallPrompt = null;
    refreshInstallButton();
    renderSettings();
    toast('Binah instalada. Bom estudo, direto da tela inicial.');
  });

  /* ---------------- Service worker ---------------- */
  var swRegistration = null;
  var reloadingForUpdate = false;
  function offerUpdate(registration) {
    if (!registration.waiting) return;
    toast('Uma nova versão da Binah está pronta.', [
      {
        label: 'Atualizar agora', handler: function () {
          if (registration.waiting) {
            registration.waiting.postMessage({ type: 'SKIP_WAITING' });
          }
        }
      },
      { label: 'Depois', ghost: true, handler: function () {} }
    ]);
  }
  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    /* Service worker exige HTTPS ou localhost; em file:// ele nem tenta. */
    if (window.location.protocol !== 'https:' &&
        window.location.hostname !== 'localhost' &&
        window.location.hostname !== '127.0.0.1') return;
    navigator.serviceWorker.register(BASE + 'service-worker.js', { scope: BASE || './' })
      .then(function (registration) {
        swRegistration = registration;
        if (registration.waiting && navigator.serviceWorker.controller) {
          offerUpdate(registration);
        }
        registration.addEventListener('updatefound', function () {
          var installing = registration.installing;
          if (!installing) return;
          installing.addEventListener('statechange', function () {
            if (installing.state === 'installed' && navigator.serviceWorker.controller) {
              offerUpdate(registration);
            }
          });
        });
      })
      .catch(function () { /* offline é bônus: sem SW o site segue normal */ });
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (reloadingForUpdate) return;
      reloadingForUpdate = true;
      window.location.reload();
    });
  }
  function scheduleServiceWorker() {
    var start = function () {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(registerServiceWorker, { timeout: 3000 });
      } else {
        window.setTimeout(registerServiceWorker, 800);
      }
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
  }

  /* ---------------- Notificações locais (opt-in) ----------------
     Sem servidor de push: o lembrete é agendado pela própria página,
     com a Binah aberta ou ao abrir depois do horário escolhido.
     Só dispara com opt-in explícito e permissão do navegador. */
  var reminderTimer = null;
  var reminderInterval = null;

  function notificationPermission() {
    if (!('Notification' in window)) return 'unsupported';
    return Notification.permission;
  }
  function requestNotificationPermission() {
    if (!('Notification' in window)) return Promise.resolve('unsupported');
    if (Notification.permission !== 'default') return Promise.resolve(Notification.permission);
    try {
      var result = Notification.requestPermission();
      if (result && typeof result.then === 'function') return result;
    } catch (e) { /* navegadores antigos usam callback */ }
    return new Promise(function (resolve) {
      Notification.requestPermission(function (permission) { resolve(permission); });
    });
  }
  function nextLessonInfo() {
    try {
      if (window.BinahGame && typeof window.BinahGame.stats === 'function') {
        var stats = window.BinahGame.stats();
        if (stats && stats.next) return stats.next;
      }
    } catch (e) { /* segue sem o título da fase */ }
    return null;
  }
  function showReminderNotification() {
    var next = nextLessonInfo();
    var title = 'Hora da sua fase na Binah';
    var body = next
      ? 'Sua próxima fase é “' + next.t + '”. Alguns minutos já mantêm a sequência.'
      : 'Alguns minutos de estudo já mantêm sua sequência viva.';
    var targetPath = next ? next.p : 'roots/painel/dashboard.html';
    var options = {
      body: body,
      icon: new URL(BASE + 'assets/icons/icon-192.png', window.location.href).href,
      badge: new URL(BASE + 'assets/icons/icon-192.png', window.location.href).href,
      tag: 'binah-lembrete-diario',
      renotify: false,
      data: { url: new URL(BASE + targetPath, window.location.href).href }
    };
    var show = function () {
      try {
        var notification = new Notification(title, options);
        notification.addEventListener('click', function () {
          window.focus();
          window.location.href = options.data.url;
          notification.close();
        });
      } catch (e) { /* alguns navegadores exigem SW para notificar */ }
    };
    if (swRegistration && typeof swRegistration.showNotification === 'function') {
      return swRegistration.showNotification(title, options).catch(show);
    }
    if ('serviceWorker' in navigator) {
      return navigator.serviceWorker.getRegistration(BASE || './')
        .then(function (registration) {
          if (registration && typeof registration.showNotification === 'function') {
            swRegistration = registration;
            return registration.showNotification(title, options);
          }
          show();
          return undefined;
        })
        .catch(show);
    }
    show();
    return Promise.resolve();
  }
  function reminderDateForToday() {
    var parts = prefs.reminder.time.split(':');
    var date = new Date();
    date.setHours(Number(parts[0]), Number(parts[1]), 0, 0);
    return date;
  }
  function checkReminder() {
    if (!prefs.reminder.enabled) return;
    if (notificationPermission() !== 'granted') return;
    if (prefs.reminder.lastShownDate === todayKey()) return;
    if (new Date() < reminderDateForToday()) return;
    if (studiedToday()) {
      /* Já estudou hoje: marca como cumprido e não incomoda. */
      prefs.reminder.lastShownDate = todayKey();
      savePrefs();
      return;
    }
    prefs.reminder.lastShownDate = todayKey();
    savePrefs();
    showReminderNotification();
  }
  function scheduleReminder() {
    if (reminderTimer) { window.clearTimeout(reminderTimer); reminderTimer = null; }
    if (reminderInterval) { window.clearInterval(reminderInterval); reminderInterval = null; }
    if (!prefs.reminder.enabled) return;
    var next = reminderDateForToday();
    if (next <= new Date()) next.setDate(next.getDate() + 1);
    var delay = Math.min(next.getTime() - Date.now(), 2147483647);
    reminderTimer = window.setTimeout(function () {
      checkReminder();
      scheduleReminder();
    }, delay);
    /* Rede de segurança para relógio/suspensão do aparelho. */
    reminderInterval = window.setInterval(checkReminder, 60000);
  }
  function enableReminder(time) {
    if (validTime(time)) prefs.reminder.time = time;
    return requestNotificationPermission().then(function (permission) {
      if (permission === 'granted') {
        prefs.reminder.enabled = true;
        /* Se o horário de hoje já passou, o primeiro lembrete é amanhã:
           nada de notificação surpresa logo ao ativar. */
        if (new Date() >= reminderDateForToday()) {
          prefs.reminder.lastShownDate = todayKey();
        }
        savePrefs();
        scheduleReminder();
        renderSettings();
        return 'granted';
      }
      prefs.reminder.enabled = false;
      savePrefs();
      scheduleReminder();
      renderSettings();
      return permission;
    });
  }
  function disableReminder() {
    prefs.reminder.enabled = false;
    savePrefs();
    scheduleReminder();
    renderSettings();
  }

  /* ---------------- Onboarding de primeira visita ---------------- */
  var onboardingOpen = false;
  function optionHTML(name, item, selectedId) {
    return '<label class="binah-onboard-option">' +
      '<input type="radio" name="' + name + '" value="' + item.id + '"' +
      (item.id === selectedId ? ' checked' : '') + '>' +
      '<span><strong>' + item.label + '</strong><small>' + item.hint + '</small></span>' +
      '</label>';
  }
  function openOnboarding() {
    if (onboardingOpen) return;
    onboardingOpen = true;
    var previouslyFocused = document.activeElement;
    var previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    var draft = {
      goal: prefs.onboarding.goal || '',
      level: prefs.onboarding.level || '',
      reminderEnabled: prefs.reminder.enabled,
      reminderTime: prefs.reminder.time
    };
    var step = 0;
    var totalSteps = 3;

    var backdrop = document.createElement('div');
    backdrop.className = 'binah-onboard-backdrop';
    var dialog = document.createElement('div');
    dialog.className = 'binah-onboard';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'binah-onboard-title');
    backdrop.appendChild(dialog);
    document.body.appendChild(backdrop);

    function close(result) {
      onboardingOpen = false;
      document.body.style.overflow = previousOverflow;
      backdrop.remove();
      document.removeEventListener('keydown', onKeydown, true);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
      return result;
    }
    function skip() {
      if (!prefs.onboarding.done) {
        prefs.onboarding.skipped = true;
        savePrefs();
      }
      close('skipped');
      toast('Sem pressa. Você pode definir sua meta depois, em Progresso.');
      renderSettings();
    }
    function finish() {
      var finishButton = dialog.querySelector('[data-onboard-finish]');
      if (finishButton) finishButton.disabled = true;
      var apply = function (permission) {
        prefs.onboarding.done = true;
        prefs.onboarding.skipped = false;
        prefs.onboarding.goal = draft.goal;
        prefs.onboarding.level = draft.level;
        prefs.onboarding.completedAt = new Date().toISOString();
        savePrefs();
        close('done');
        renderSettings();
        var message = 'Meta guardada neste aparelho: ' + labelOf(GOALS, draft.goal).toLowerCase() + '.';
        if (draft.reminderEnabled && permission === 'granted') {
          message += ' Lembrete diário às ' + draft.reminderTime + ', só neste aparelho.';
        } else if (draft.reminderEnabled && permission === 'denied') {
          message += ' As notificações ficaram bloqueadas no navegador, então o lembrete não foi ativado.';
        } else if (draft.reminderEnabled && permission === 'unsupported') {
          message += ' Este navegador não suporta notificações, então o lembrete não foi ativado.';
        }
        toast(message, [
          {
            label: 'Ver a trilha da minha meta', handler: function () {
              window.location.href = BASE + goalTrail(draft.goal);
            }
          },
          { label: 'Ficar aqui', ghost: true, handler: function () {} }
        ]);
      };
      if (draft.reminderEnabled) {
        enableReminder(draft.reminderTime).then(apply).catch(function () { apply('denied'); });
      } else {
        disableReminder();
        apply('off');
      }
    }
    function readStep() {
      if (step === 0) {
        var goal = dialog.querySelector('input[name="binah-goal"]:checked');
        draft.goal = goal ? goal.value : '';
        return Boolean(draft.goal);
      }
      if (step === 1) {
        var level = dialog.querySelector('input[name="binah-level"]:checked');
        draft.level = level ? level.value : '';
        return Boolean(draft.level);
      }
      var toggle = dialog.querySelector('[data-onboard-reminder]');
      var time = dialog.querySelector('[data-onboard-time]');
      draft.reminderEnabled = Boolean(toggle && toggle.checked);
      if (time && validTime(time.value)) draft.reminderTime = time.value;
      return true;
    }
    function render() {
      var progress = '';
      for (var i = 0; i < totalSteps; i++) {
        progress += '<li class="' + (i <= step ? 'on' : '') + '"></li>';
      }
      var body = '';
      if (step === 0) {
        body = '<fieldset><legend>Qual é a sua meta?</legend>' +
          '<p class="binah-onboard-hint">Ela fica salva só neste aparelho e ajuda a Binah a apontar seu próximo passo. Sem conta, sem cadastro.</p>' +
          '<div class="binah-onboard-options">' +
          GOALS.map(function (goal) { return optionHTML('binah-goal', goal, draft.goal); }).join('') +
          '</div></fieldset>';
      } else if (step === 1) {
        body = '<fieldset><legend>Como está seu nível hoje?</legend>' +
          '<p class="binah-onboard-hint">Sem julgamento: é só para a jornada começar do ponto certo para você.</p>' +
          '<div class="binah-onboard-options">' +
          LEVELS.map(function (level) { return optionHTML('binah-level', level, draft.level); }).join('') +
          '</div></fieldset>';
      } else {
        body = '<fieldset><legend>Quer um lembrete diário?</legend>' +
          '<p class="binah-onboard-hint">Opcional e só neste aparelho: sem servidor e sem push. ' +
          'O lembrete aparece com a Binah aberta ou ao abrir depois do horário, e some nos dias em que você já estudou.</p>' +
          '<div class="binah-onboard-options">' +
          '<label class="binah-onboard-option">' +
          '<input type="checkbox" data-onboard-reminder' + (draft.reminderEnabled ? ' checked' : '') + '>' +
          '<span><strong>Sim, me lembre de estudar</strong>' +
          '<small>Você pode desligar quando quiser, em Progresso.</small></span></label>' +
          '</div>' +
          '<div class="binah-onboard-time">' +
          '<label for="binah-onboard-time">Horário do lembrete</label>' +
          '<input id="binah-onboard-time" data-onboard-time type="time" value="' + draft.reminderTime + '"' +
          (draft.reminderEnabled ? '' : ' disabled') + '>' +
          '</div></fieldset>';
      }
      dialog.innerHTML =
        '<div class="binah-onboard-mark" aria-hidden="true">ב</div>' +
        '<h2 id="binah-onboard-title">Bem-vindo à Binah</h2>' +
        '<p class="binah-onboard-lead">Da curiosidade ao entendimento, um passo por dia. ' +
        'Três perguntas rápidas para montar sua jornada.</p>' +
        '<ol class="binah-onboard-progress" aria-label="Passo ' + (step + 1) + ' de ' + totalSteps + '">' +
        progress + '</ol>' +
        body +
        '<p class="binah-onboard-error" data-onboard-error role="alert" hidden></p>' +
        '<div class="binah-onboard-actions">' +
        '<button type="button" class="binah-onboard-skip" data-onboard-skip>Pular por agora</button>' +
        '<div class="binah-onboard-nav">' +
        (step > 0 ? '<button type="button" class="binah-app-btn ghost" data-onboard-back>Voltar</button>' : '') +
        (step < totalSteps - 1
          ? '<button type="button" class="binah-app-btn" data-onboard-next>Continuar</button>'
          : '<button type="button" class="binah-app-btn" data-onboard-finish>Começar minha jornada</button>') +
        '</div></div>';

      var error = dialog.querySelector('[data-onboard-error]');
      var showError = function (message) {
        error.textContent = message;
        error.hidden = false;
        announce(message);
      };
      dialog.querySelector('[data-onboard-skip]').addEventListener('click', skip);
      var back = dialog.querySelector('[data-onboard-back]');
      if (back) back.addEventListener('click', function () { readStep(); step--; render(); });
      var next = dialog.querySelector('[data-onboard-next]');
      if (next) next.addEventListener('click', function () {
        if (!readStep()) {
          showError(step === 0 ? 'Escolha uma meta para continuar, ou pule por agora.' : 'Escolha seu nível para continuar, ou pule por agora.');
          return;
        }
        step++;
        render();
      });
      var finishButton = dialog.querySelector('[data-onboard-finish]');
      if (finishButton) finishButton.addEventListener('click', function () {
        readStep();
        finish();
      });
      var toggle = dialog.querySelector('[data-onboard-reminder]');
      if (toggle) {
        toggle.addEventListener('change', function () {
          var time = dialog.querySelector('[data-onboard-time]');
          if (time) {
            time.disabled = !toggle.checked;
            if (toggle.checked) time.focus();
          }
        });
      }
      var first = dialog.querySelector('input:checked') ||
        dialog.querySelector('input') ||
        dialog.querySelector('[data-onboard-next], [data-onboard-finish]');
      if (first) first.focus();
    }
    function onKeydown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        skip();
        return;
      }
      if (event.key !== 'Tab') return;
      var focusable = dialog.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    backdrop.addEventListener('mousedown', function (event) {
      if (event.target === backdrop) skip();
    });
    document.addEventListener('keydown', onKeydown, true);
    render();
  }
  function maybeShowOnboarding() {
    if (prefs.onboarding.done || prefs.onboarding.skipped) return;
    var show = function () {
      if (document.visibilityState === 'visible') openOnboarding();
    };
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(function () { window.setTimeout(show, 600); }, { timeout: 2500 });
    } else {
      window.setTimeout(show, 900);
    }
  }

  /* ---------------- Cartão de preferências ---------------- */
  function settingsSummary() {
    var parts = [];
    if (prefs.onboarding.done && prefs.onboarding.goal) {
      parts.push('Meta: ' + labelOf(GOALS, prefs.onboarding.goal) + '.');
    }
    if (prefs.onboarding.done && prefs.onboarding.level) {
      parts.push('Nível: ' + labelOf(LEVELS, prefs.onboarding.level) + '.');
    }
    if (!parts.length) parts.push('Você ainda não definiu meta e nível.');
    if (prefs.reminder.enabled && notificationPermission() === 'granted') {
      parts.push('Lembrete diário às ' + prefs.reminder.time + ', só neste aparelho.');
    } else if (prefs.reminder.enabled) {
      parts.push('Lembrete escolhido para às ' + prefs.reminder.time + ', aguardando permissão de notificação do navegador.');
    } else {
      parts.push('Lembrete diário desligado.');
    }
    if (isStandalone()) parts.push('App instalado neste aparelho.');
    return parts.join(' ');
  }
  function applyA11yNow() {
    if (window.BinahGame && window.BinahGame.applyA11y) window.BinahGame.applyA11y();
  }

  function renderSettings() {
    var hosts = document.querySelectorAll('[data-binah-app-settings]');
    if (!hosts.length) return;
    hosts.forEach(function (host) {
      host.innerHTML = '';
      var card = document.createElement('div');
      card.className = 'binah-app-settings';
      var title = document.createElement('h3');
      title.textContent = 'Sua jornada neste aparelho';
      var summary = document.createElement('p');
      summary.textContent = settingsSummary();
      var note = document.createElement('p');
      note.textContent = 'Meta, nível, lembrete e progresso ficam salvos só aqui, sem conta. ' +
        'Com o app instalado, as páginas já visitadas abrem até offline.';
      var actions = document.createElement('div');
      actions.className = 'binah-app-settings-actions';

      var edit = document.createElement('button');
      edit.type = 'button';
      edit.className = 'binah-app-btn small';
      edit.textContent = prefs.onboarding.done ? 'Editar meta e nível' : 'Definir meta e nível';
      edit.addEventListener('click', openOnboarding);
      actions.appendChild(edit);

      var reminderButton = document.createElement('button');
      reminderButton.type = 'button';
      reminderButton.className = 'binah-app-btn small ghost';
      reminderButton.textContent = prefs.reminder.enabled
        ? 'Desligar lembrete das ' + prefs.reminder.time
        : 'Ativar lembrete diário';
      reminderButton.addEventListener('click', function () {
        if (prefs.reminder.enabled) {
          disableReminder();
          toast('Lembrete desligado. Você pode reativar quando quiser.');
          return;
        }
        enableReminder(prefs.reminder.time).then(function (permission) {
          if (permission === 'granted') {
            toast('Lembrete diário ativado para às ' + prefs.reminder.time + ', só neste aparelho.');
          } else if (permission === 'unsupported') {
            toast('Este navegador não suporta notificações locais.');
          } else {
            toast('O navegador não liberou as notificações, então o lembrete não foi ativado.');
          }
        });
      });
      actions.appendChild(reminderButton);

      if (!isStandalone()) {
        var install = document.createElement('button');
        install.type = 'button';
        install.className = 'binah-app-btn small ghost';
        install.textContent = 'Instalar app';
        install.addEventListener('click', function () { promptInstall(); });
        actions.appendChild(install);
      }

      var a11yTitle = document.createElement('h3');
      a11yTitle.textContent = 'Acessibilidade e leitura';
      var a11yNote = document.createElement('p');
      a11yNote.textContent = 'Vale para todas as páginas e lições, salvo só neste aparelho.';
      var a11yActions = document.createElement('div');
      a11yActions.className = 'binah-app-settings-actions';
      a11yActions.setAttribute('role', 'group');
      a11yActions.setAttribute('aria-label', 'Tamanho do texto');
      [100, 112, 125].forEach(function (size) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'binah-app-btn small' + (prefs.accessibility.font === size ? '' : ' ghost');
        b.textContent = size === 100 ? 'Texto normal' : 'Texto ' + size + '%';
        b.setAttribute('aria-pressed', prefs.accessibility.font === size ? 'true' : 'false');
        b.addEventListener('click', function () {
          prefs.accessibility.font = size; savePrefs(); applyA11yNow(); renderSettings();
          announce('Tamanho do texto: ' + size + '%.');
        });
        a11yActions.appendChild(b);
      });
      [['contrast', 'Contraste alto'], ['motion', 'Reduzir movimento']].forEach(function (pair) {
        var b = document.createElement('button');
        b.type = 'button';
        var on = !!prefs.accessibility[pair[0]];
        b.className = 'binah-app-btn small' + (on ? '' : ' ghost');
        b.textContent = pair[1] + (on ? ': ligado' : ': desligado');
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.addEventListener('click', function () {
          prefs.accessibility[pair[0]] = !prefs.accessibility[pair[0]];
          savePrefs(); applyA11yNow(); renderSettings();
          announce(pair[1] + (prefs.accessibility[pair[0]] ? ' ligado.' : ' desligado.'));
        });
        a11yActions.appendChild(b);
      });

      var backupTitle = document.createElement('h3');
      backupTitle.textContent = 'Backup do progresso';
      var backupNote = document.createElement('p');
      backupNote.textContent = 'Baixe um arquivo com sua jornada e guarde onde quiser. ' +
        'Se trocar de aparelho ou limpar o navegador, importe o arquivo e continue de onde parou.';
      var backupActions = document.createElement('div');
      backupActions.className = 'binah-app-settings-actions';
      var exportButton = document.createElement('button');
      exportButton.type = 'button';
      exportButton.className = 'binah-app-btn small';
      exportButton.textContent = 'Baixar backup';
      exportButton.addEventListener('click', exportBackup);
      backupActions.appendChild(exportButton);
      var importButton = document.createElement('button');
      importButton.type = 'button';
      importButton.className = 'binah-app-btn small ghost';
      importButton.textContent = 'Restaurar backup';
      var fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = 'application/json,.json';
      fileInput.hidden = true;
      fileInput.setAttribute('aria-label', 'Escolher arquivo de backup da Binah');
      fileInput.addEventListener('change', function () {
        importBackupFile(fileInput.files && fileInput.files[0]);
        fileInput.value = '';
      });
      importButton.addEventListener('click', function () { fileInput.click(); });
      backupActions.appendChild(importButton);
      backupActions.appendChild(fileInput);

      card.appendChild(title);
      card.appendChild(summary);
      card.appendChild(note);
      card.appendChild(actions);
      card.appendChild(backupTitle);
      card.appendChild(backupNote);
      card.appendChild(backupActions);
      card.appendChild(a11yTitle);
      card.appendChild(a11yNote);
      card.appendChild(a11yActions);
      host.appendChild(card);
    });
  }

  /* Ganchos opcionais para qualquer página principal. */
  function wireHooks() {
    document.querySelectorAll('[data-binah-install]').forEach(function (el) {
      el.addEventListener('click', function () { promptInstall(); });
    });
    document.querySelectorAll('[data-binah-onboarding-open]').forEach(function (el) {
      el.addEventListener('click', openOnboarding);
    });
  }

  /* ---------------- Conexão ---------------- */
  var wasOffline = false;
  window.addEventListener('offline', function () {
    wasOffline = true;
    toast('Você ficou offline. As páginas já visitadas continuam disponíveis neste aparelho.');
  });
  window.addEventListener('online', function () {
    if (!wasOffline) return;
    wasOffline = false;
    toast('Conexão de volta. Bom estudo!');
  });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') checkReminder();
  });

  /* ---------------- Início ---------------- */
  function init() {
    createInstallButton();
    renderSettings();
    wireHooks();
    scheduleServiceWorker();
    scheduleReminder();
    checkReminder();
    maybeShowOnboarding();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.BinahApp = {
    version: '1.0.0',
    getPreferences: function () { return JSON.parse(JSON.stringify(prefs)); },
    openOnboarding: openOnboarding,
    promptInstall: promptInstall,
    buildBackup: buildBackup,
    parseBackup: parseBackup,
    studiedToday: studiedToday,
    enableReminder: enableReminder,
    disableReminder: disableReminder,
    isStandalone: isStandalone
  };
})();
