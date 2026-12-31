/* Ma'at floats beside whichever section you are on and reads it to you when you ask.
   She follows the cursor on a computer and the scroll on a phone. She never speaks on her own.
   Works on normal pages and inside the site's document viewer.
   Prefers the matching recording; falls back to a live browser voice (speechSynthesis) when a
   section has no recording, when its content has drifted and no fallback clip is registered, or
   when the recording fails to load. Sections and recordings are listed in maat-read-data.js;
   new blocks can carry data-jeb-label to be spoken live without touching the data file. */
(function () {
  'use strict';
  var D = window.MAAT_READ, me = document.currentScript;
  if (!D || !me || !document.body) return;
  var base = new URL('.', me.src), framed = false, OFF = 'maatFollow', VKEY = 'maatVoice', RKEY = 'maatRate';
  try { framed = window.self !== window.top; } catch (e) { framed = true; }
  var pageId = me.getAttribute('data-page'), rows = D[pageId] || [];
  if (!rows.length && !document.querySelector('[data-jeb-label]')) return;

  /* Live browser voice. speechSynthesis is a built-in Web API, not a vendored library, so the
     "no borrowed code" rule still holds. Everything no-ops cleanly when the browser lacks it. */
  var TTS = typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';
  var V_QUALITY = /premium|enhanced|neural|natural|siri/i;
  var V_NOVELTY = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Kathy|Ralph|Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley)\b/i;
  var V_PREFERRED = ['Ava', 'Evan', 'Zoe', 'Allison', 'Samantha', 'Nathan', 'Tom', 'Susan', 'Daniel', 'Serena', 'Karen', 'Moira'];

  var feather = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 21C8 14 10 9 16 3c3 5 2 11-7 13"/><path d="M11 12l5-1M12.5 9l5-1"/></svg>';
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }

  /* A fingerprint of the words on screen. If a section is edited later, the short fallback plays
     or the live voice reads it, so the on-screen text and the spoken text never disagree. */
  function words(node) {
    var c = node.cloneNode(true);
    c.querySelectorAll('.maat,.maat-hear,script,style').forEach(function (n) { n.remove(); });
    return (c.textContent || '').replace(/\s+/g, ' ').trim();
  }
  function hash(t) { var h = 5381; for (var i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; return h.toString(36); }

  var targets = [];
  rows.forEach(function (r) { var n = document.querySelector(r.sel); if (n) targets.push({ row: r, node: n, clip: r.clip }); });
  targets.forEach(function (t) {
    t.node.setAttribute('data-maat-section', '');
    if (t.row.label && !t.node.hasAttribute('data-jeb-label')) t.node.setAttribute('data-jeb-label', t.row.label);
    if (t.row.hash && hash(words(t.node)) !== t.row.hash) t.clip = t.row.fallback || null;
  });
  /* A section tagged data-jeb-label but not registered in maat-read-data.js is TTS-only. */
  document.querySelectorAll('[data-jeb-label]').forEach(function (n) {
    if (n.closest('.maat')) return;
    if (targets.some(function (t) { return t.node === n; })) return;
    n.setAttribute('data-maat-section', '');
    targets.push({ row: { tts: true, label: n.getAttribute('data-jeb-label') || 'section' }, node: n, clip: null });
  });
  if (!targets.length) return;

  /* The manual library changes with each plug-in and chapter, so its recording is chosen when you ask. */
  function resolve(t) {
    if (!t.row.library) return { clip: t.clip, label: t.row.label };
    var tab = document.querySelector('#chapter-nav button.active'), ch = tab ? tab.getAttribute('data-chapter') : 'overview', id = '', nm = '';
    try { if (typeof selected !== 'undefined' && selected) { id = selected.id; nm = selected.name; } } catch (e) {}
    if (id === 'DIH_ROUTING_STUDIO') return { clip: 'plug-DIH_ROUTING_STUDIO', label: nm };
    if (ch === 'overview') return { clip: id ? 'plug-' + id : 'sec-manuals', label: nm || t.row.label };
    return { clip: 'ch-' + ch, label: (nm ? nm + ' · ' : '') + (tab ? tab.textContent.trim() : '') };
  }

  var ui = el('div', 'maat maat-float'), fly = el('button', 'maat-fly'), tag = el('button', 'maat-tag'), stop = el('button', 'maat-tag maat-stop', 'Stop'), say = el('span', 'maat-sr');
  fly.type = tag.type = stop.type = 'button'; say.setAttribute('role', 'status'); say.setAttribute('aria-live', 'polite');
  fly.innerHTML = '<svg class="maat-ring" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26"/><circle class="on" cx="28" cy="28" r="26" pathLength="100"/></svg>' + feather + '<svg class="maat-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1"/><rect x="13.5" y="5" width="4" height="14" rx="1"/></svg>';
  tag.tabIndex = -1; stop.hidden = true; ui.append(fly, tag, stop, say); document.body.appendChild(ui);
  var ring = fly.querySelector('.on');

  /* Collapsible voice-settings strip: section picker, voice picker, speed, and the identity note.
     Appears bottom-left of the viewport so it never collides with the floating avatar on the right. */
  var controls = el('div', 'maat maat-controls'), det = el('details', 'maat-controls-details');
  var sum = el('summary', 'maat-controls-summary', 'Ma\u2019at voice settings');
  var cbody = el('div', 'maat-controls-body');
  controls.setAttribute('aria-label', 'Ma\u2019at voice settings');
  var secLabel = el('label', 'maat-controls-field', 'Section'), secSel = document.createElement('select');
  secSel.className = 'maat-controls-input'; secLabel.appendChild(secSel);
  var readSel = el('button', 'maat-controls-btn', 'Have Ma\u2019at read selected section'); readSel.type = 'button';
  var vLabel = el('label', 'maat-controls-field', 'Voice'), vSel = document.createElement('select');
  vSel.className = 'maat-controls-input';
  var autoOpt = document.createElement('option'); autoOpt.value = ''; autoOpt.textContent = 'Natural voice (automatic)';
  vSel.appendChild(autoOpt); vLabel.appendChild(vSel);
  var vNote = el('small', 'maat-controls-note', '');
  var rLabel = el('label', 'maat-controls-field', 'Speed'), rRow = el('span', 'maat-controls-rate');
  var rInput = document.createElement('input'); rInput.type = 'range'; rInput.min = '0.6'; rInput.max = '1.25'; rInput.step = '0.05';
  var storedRate = null; try { storedRate = localStorage.getItem(RKEY); } catch (e) {}
  rInput.value = storedRate && !isNaN(parseFloat(storedRate)) ? storedRate : '0.9';
  var rOut = document.createElement('output'); rOut.className = 'maat-controls-rate-out'; rOut.textContent = Number(rInput.value).toFixed(2) + 'x';
  rRow.append(rInput, rOut); rLabel.appendChild(rRow);
  var identity = el('p', 'maat-controls-identity', 'Ma\u2019at is the read-along voice for this storefront. She is a guide identity, not a DIH plug-in, and does not rename any of the audio modules.');
  cbody.append(secLabel, readSel, vLabel, vNote, rLabel, identity);
  det.append(sum, cbody); controls.appendChild(det); document.body.appendChild(controls);
  if (!TTS) { vSel.disabled = true; rInput.disabled = true; vNote.textContent = 'Live voice is unavailable in this browser; registered recordings still play.'; }

  function fillSections() {
    secSel.innerHTML = '';
    targets.forEach(function (t, i) {
      var o = document.createElement('option'); o.value = String(i); o.textContent = t.row.label || ('Section ' + (i + 1));
      secSel.appendChild(o);
    });
  }
  fillSections();

  function voiceScore(v, locale) {
    if (!v || !v.lang || !/^en([-_]|$)/i.test(v.lang)) return -1;
    var n = String(v.name || '');
    if (V_NOVELTY.test(n)) return -1;
    var sc = 1;
    if (V_QUALITY.test(n)) sc += 100;
    if (v.localService) sc += 20;
    if (locale && v.lang.replace('_', '-').toLowerCase() === String(locale).toLowerCase()) sc += 10;
    else if (/^en[-_]US$/i.test(v.lang)) sc += 4;
    for (var i = 0; i < V_PREFERRED.length; i++) {
      if (n.toLowerCase().indexOf(V_PREFERRED[i].toLowerCase()) === 0) { sc += V_PREFERRED.length - i; break; }
    }
    return sc;
  }
  function pickVoice(voices, locale) {
    var best = null, bs = 0;
    for (var i = 0; i < (voices || []).length; i++) {
      var sc = voiceScore(voices[i], locale);
      if (sc > bs) { bs = sc; best = voices[i]; }
    }
    return best;
  }
  function chosenVoice() {
    if (!TTS) return null;
    var voices = speechSynthesis.getVoices();
    if (vSel.value) { for (var i = 0; i < voices.length; i++) if (voices[i].name === vSel.value) return voices[i]; }
    return pickVoice(voices, navigator.language);
  }
  function populateVoices() {
    if (!TTS) return;
    var selected = vSel.value;
    if (!selected) { try { selected = localStorage.getItem(VKEY) || ''; } catch (e) {} }
    vSel.innerHTML = '';
    var auto = document.createElement('option'); auto.value = ''; auto.textContent = 'Natural voice (automatic)'; vSel.appendChild(auto);
    var voices = speechSynthesis.getVoices();
    voices.forEach(function (v) {
      var o = document.createElement('option');
      o.value = v.name;
      o.textContent = v.name + (v.lang ? ' (' + v.lang + ')' : '');
      if (v.name === selected) o.selected = true;
      vSel.appendChild(o);
    });
    var pick = pickVoice(voices, navigator.language);
    if (pick && !vSel.value) {
      vNote.textContent = 'Automatic is using ' + pick.name + '. For the best sound add a Premium or Enhanced voice in System Settings, Accessibility, Spoken Content.';
    } else if (vSel.value) {
      vNote.textContent = '';
    }
  }

  /* Strip Ma'at's own UI from a cloned section before speaking its words. */
  function ttsText(node) {
    var c = node.cloneNode(true);
    c.querySelectorAll('.maat, .maat-hear, .maat-controls, button, input, select, output, script, style').forEach(function (n) { n.remove(); });
    return (c.innerText || c.textContent || '').replace(/\s+/g, ' ').trim();
  }

  var audio = new Audio(), playing = null, wanted = false, target = null, peekT = 0, hideT = 0, mouse = null, turn = 0;
  audio.preload = 'none';
  var hoverable = window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  function follows() { try { return localStorage.getItem(OFF) !== 'off'; } catch (e) { return true; } }

  function paint() {
    var same = playing && target === playing.t, r = target ? resolve(target) : null, name = r ? r.label : '';
    if (same && playing.mode === 'audio' && r.clip !== playing.clip) same = false;
    var txt = same ? (wanted ? 'Pause' : 'Resume') : (window.innerWidth <= 560 ? 'Hear' : 'Hear this section');
    tag.textContent = txt; fly.setAttribute('aria-label', same ? (wanted ? 'Pause Ma\u2019at' : 'Resume Ma\u2019at') : 'Have Ma\u2019at read: ' + name);
    stop.hidden = !playing; ui.classList.toggle('busy', !!playing); ui.classList.toggle('live', !!playing && wanted); ui.classList.toggle('mine', !!same);
    ring.style.strokeDashoffset = playing && playing.mode === 'audio' && audio.duration ? 100 - 100 * audio.currentTime / audio.duration : 100;
  }
  function mark(t) { document.querySelectorAll('.maat-listening').forEach(function (n) { n.classList.remove('maat-listening'); }); if (t) t.node.classList.add('maat-listening'); }
  function hush(msg) {
    turn++; wanted = false; playing = null;
    audio.pause(); audio.removeAttribute('src');
    if (TTS) { try { speechSynthesis.cancel(); } catch (e) {} }
    mark(null);
    if (msg) say.textContent = msg;
    paint();
  }
  function run() {
    var n = turn; wanted = true; paint();
    var p = audio.play();
    if (p) p.catch(function (e) {
      if (n !== turn) return;
      if (!playing || playing.mode !== 'audio') return;
      if (e && e.name === 'AbortError') return;
      lost();
    });
  }
  function lost() {
    if (!playing || playing.mode !== 'audio') return;
    if (TTS && !playing.triedFallback) {
      playing.triedFallback = true;
      readTTS(playing.t, 'Recording unavailable \u2014 Ma\u2019at is reading live: ');
      return;
    }
    hush('The recording didn\u2019t load. You can read this section on screen.'); tag.textContent = 'Recording didn\u2019t load'; peek(3500);
  }

  function readTTS(t, prefix) {
    if (!t) return;
    if (!TTS) { hush('Live voice is unavailable in this browser. You can read this section on screen.'); return; }
    document.dispatchEvent(new CustomEvent('maat:quiet', { detail: 'read' }));
    audio.pause(); audio.removeAttribute('src');
    try { speechSynthesis.cancel(); } catch (e) {}
    target = t; mark(t);
    playing = { t: t, clip: null, mode: 'tts' };
    say.textContent = (prefix || 'Ma\u2019at is reading: ') + (t.row.label || 'selected section');
    var txt = ttsText(t.node);
    if (!txt) { hush('This section has no spoken text.'); return; }
    var u = new SpeechSynthesisUtterance(txt);
    var v = chosenVoice(); if (v) u.voice = v;
    var r = parseFloat(rInput.value); u.rate = (r && r > 0.4 && r < 2) ? r : 0.9;
    u.onstart = function () { wanted = true; paint(); };
    u.onend = function () { if (playing && playing.mode === 'tts' && playing.t === t) { hush('Ma\u2019at finished reading.'); place(); } };
    u.onerror = function () { if (playing && playing.mode === 'tts' && playing.t === t) { hush('Ma\u2019at could not start speech in this browser.'); } };
    wanted = true;
    try { speechSynthesis.speak(u); } catch (e) { hush('Ma\u2019at could not start speech in this browser.'); return; }
    paint(); place();
  }

  function read(t) {
    if (!t) return;
    if (!t.clip) { readTTS(t); return; }
    var r = resolve(t);
    if (!r.clip) { readTTS(t); return; }
    document.dispatchEvent(new CustomEvent('maat:quiet', { detail: 'read' }));
    hush(); playing = { t: t, clip: r.clip, mode: 'audio', triedFallback: false }; target = t; mark(t); say.textContent = 'Ma\u2019at is reading: ' + r.label;
    audio.src = new URL('audio/' + r.clip + '.mp3?v=' + D.v, base).href; run(); place();
  }
  function press() {
    if (!target) return;
    if (playing && playing.t === target) {
      if (playing.mode === 'tts') {
        if (TTS && speechSynthesis.paused) { try { speechSynthesis.resume(); } catch (e) {} wanted = true; paint(); }
        else { try { speechSynthesis.pause(); } catch (e) {} wanted = false; paint(); }
        return;
      }
      if (resolve(target).clip === playing.clip) {
        if (wanted) { wanted = false; audio.pause(); paint(); } else run();
        return;
      }
    }
    read(target);
  }
  audio.addEventListener('timeupdate', paint);
  audio.addEventListener('ended', function () { if (playing && playing.mode === 'audio') { hush('Ma\u2019at finished reading.'); place(); } });
  audio.addEventListener('error', function () { if (wanted && playing && playing.mode === 'audio') lost(); });
  /* A phone call or headphone button can pause the sound; keep the button honest. */
  audio.addEventListener('pause', function () { if (playing && playing.mode === 'audio' && wanted && !audio.ended && audio.currentTime > 0 && audio.paused) { wanted = false; paint(); } });
  audio.addEventListener('play', function () { if (playing && playing.mode === 'audio' && !wanted) { wanted = true; paint(); } });
  fly.addEventListener('click', press); tag.addEventListener('click', press);
  stop.addEventListener('click', function () { hush('Ma\u2019at stopped.'); place(); });
  document.addEventListener('maat:quiet', function (e) { if (e.detail !== 'read' && playing) { hush(); place(); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && playing) { e.preventDefault(); e.stopImmediatePropagation(); hush('Ma\u2019at stopped.'); place(); } }, true);
  window.addEventListener('pagehide', function () { hush(); });

  vSel.addEventListener('change', function () { try { localStorage.setItem(VKEY, vSel.value); } catch (e) {} });
  rInput.addEventListener('input', function () {
    rOut.textContent = Number(rInput.value).toFixed(2) + 'x';
    try { localStorage.setItem(RKEY, rInput.value); } catch (e) {}
  });
  readSel.addEventListener('click', function () {
    var idx = parseInt(secSel.value, 10);
    if (!isNaN(idx) && targets[idx]) { aim(targets[idx]); read(targets[idx]); }
  });
  if (TTS) {
    populateVoices();
    if (speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', populateVoices);
  }

  /* Where she floats: beside the visible part of the section, under any fixed header and clear of the fixed buttons. */
  var bars = document.querySelectorAll('.site-header,.masthead,.chapter-nav');
  function ceiling() {
    var y = document.querySelector('.dih-close') && !framed ? 66 : 12;
    bars.forEach(function (b) { var p = getComputedStyle(b).position, r = b.getBoundingClientRect(); if ((p === 'sticky' || p === 'fixed') && r.height && r.top <= 90 && r.bottom > 0 && r.bottom < 220) y = Math.max(y, r.bottom + 10); });
    return y;
  }
  function spot(r, vw, vh, top0) {
    var low = vh - (framed ? 74 : 142);
    if (!r || !r.height || r.bottom < top0 + 40 || r.top > vh - 60) return null;
    return { top: Math.min(Math.max(r.top + 14, top0), Math.max(top0, Math.min(r.bottom - 66, low))), right: Math.max(vw - Math.min(r.right, vw) + 12, 10) };
  }
  function place() {
    var busy = !!playing;
    if (!target || (!follows() && !busy)) { ui.classList.remove('on'); return; }
    var vw = document.documentElement.clientWidth, s = spot(target.node.getBoundingClientRect(), vw, window.innerHeight, ceiling());
    if (!s && busy) s = { top: ceiling(), right: 12 };
    if (!s) { ui.classList.remove('on'); return; }
    ui.style.top = s.top + 'px'; ui.style.right = s.right + 'px'; ui.classList.add('on');
  }
  function peek(ms) { ui.classList.add('peek'); clearTimeout(peekT); peekT = setTimeout(function () { ui.classList.remove('peek'); }, ms); }
  function aim(t) {
    if (!t || t === target) { place(); return; }
    target = t; paint(); place(); if (!hoverable) peek(2600);
    for (var i = 0; i < targets.length; i++) if (targets[i] === t) { secSel.value = String(i); break; }
  }
  function from(node) { var s = node && node.closest ? node.closest('[data-maat-section]') : null; for (var i = 0; s && i < targets.length; i++) if (targets[i].node === s) return targets[i]; return null; }
  /* The section at reading height. The line moves from the upper part of the screen to the lower part as you near the end of the page,
     so short sections at the bottom get their turn too. */
  function inView() {
    var h = window.innerHeight, room = document.documentElement.scrollHeight - h, line = h * (0.24 + 0.58 * (room > 0 ? Math.min(1, Math.max(0, window.scrollY / room)) : 0)), best = null, near = 1e9;
    targets.forEach(function (t) {
      var r = t.node.getBoundingClientRect(); if (!r.height || r.bottom < 60 || r.top > h - 60) return;
      var d = r.top <= line && r.bottom >= line ? 0 : Math.min(Math.abs(r.top - line), Math.abs(r.bottom - line));
      if (d < near) { near = d; best = t; }
    });
    return best;
  }
  document.addEventListener('pointerover', function (e) {
    if (e.pointerType === 'touch') return; if (e.target.closest && e.target.closest('.maat-float, .maat-controls')) return;
    var t = from(e.target); if (t) aim(t);
  });
  document.addEventListener('pointermove', function (e) { mouse = e.pointerType === 'touch' ? null : { x: e.clientX, y: e.clientY }; }, { passive: true });
  document.documentElement.addEventListener('pointerleave', function () { mouse = null; });
  document.addEventListener('focusin', function (e) { if (e.target.closest && e.target.closest('.maat')) return; var t = from(e.target); if (t) aim(t); });
  /* A tap on a section brings her to it. Clicks on Ma'at's own controls do not retarget. */
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.maat, .maat-hear')) return;
    var t = from(e.target); if (t) aim(t);
  });
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false; var t = null;
      if (mouse && !(ui.matches(':hover'))) t = from(document.elementFromPoint(mouse.x, mouse.y));
      if (ui.matches(':hover') && target && spot(target.node.getBoundingClientRect(), innerWidth, innerHeight, ceiling())) { place(); return; }
      aim(t || inView());
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll); window.addEventListener('load', onScroll);

  /* New plug-in or chapter: stop a reading that no longer matches the screen. */
  var lib = document.getElementById('chapter-content');
  if (lib && window.MutationObserver) new MutationObserver(function () { if (playing && playing.mode === 'audio' && playing.t.row.library && resolve(playing.t).clip !== playing.clip) hush(); paint(); place(); }).observe(lib, { childList: true });

  /* The page's own "Ma'at follows me" switch, if it has one. */
  function setFollow(on) { try { localStorage.setItem(OFF, on ? 'on' : 'off'); } catch (e) {} document.querySelectorAll('input[data-maat-follow]').forEach(function (b) { b.checked = on; }); place(); }
  document.addEventListener('change', function (e) { if (e.target.matches && e.target.matches('input[data-maat-follow]')) setFollow(e.target.checked); });
  document.querySelectorAll('input[data-maat-follow]').forEach(function (b) { b.checked = follows(); });

  /* Per-section "Have Ma'at read this section" button at the end of each target. */
  targets.forEach(function (t) {
    if (t.node.querySelector(':scope > .maat-hear')) return;
    var btn = el('button', 'maat-hear', 'Have Ma\u2019at read this section');
    btn.type = 'button'; btn.setAttribute('data-maat-read', '');
    btn.addEventListener('click', function (e) { e.preventDefault(); aim(t); read(t); });
    t.node.appendChild(btn);
  });

  window.MaatRead = {
    has: function (clip) { return targets.some(function (t) { return t.row && (t.row.clip === clip || t.row.fallback === clip); }); },
    read: function (clip) { for (var i = 0; i < targets.length; i++) if (targets[i].row && targets[i].row.clip === clip) { read(targets[i]); return true; } return false; },
    toggleFor: function (node) { var t = from(node); if (!t) return false; target = t; press(); return true; },
    isReading: function (node) { var t = from(node); return !!(playing && wanted && t === playing.t); },
    follows: follows, words: words, hash: hash, targets: targets,
    state: function () { return { clip: playing && playing.clip, mode: playing && playing.mode, wanted: wanted, target: target && target.row && (target.row.clip || target.row.label), on: ui.classList.contains('on') }; }
  };
  target = inView() || targets[0]; paint(); place(); if (!hoverable) peek(3500);
  for (var i = 0; i < targets.length; i++) if (targets[i] === target) { secSel.value = String(i); break; }
})();
