/* Ma'at floats beside whichever section you are on and reads it to you when you ask.
   She follows the cursor on a computer and the scroll on a phone. She never speaks on her own.
   Works on normal pages and inside the site's document viewer. Recordings only: no browser voice.
   Sections and recordings are listed in maat-read-data.js. */
(function () {
  'use strict';
  var D = window.MAAT_READ, me = document.currentScript;
  if (!D || !me || !document.body) return;
  var base = new URL('.', me.src), framed = false, OFF = 'maatFollow';
  try { framed = window.self !== window.top; } catch (e) { framed = true; }
  var pageId = me.getAttribute('data-page'), rows = D[pageId] || [];
  if (!rows.length) return;
  var feather = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 21C8 14 10 9 16 3c3 5 2 11-7 13"/><path d="M11 12l5-1M12.5 9l5-1"/></svg>';
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }

  /* A fingerprint of the words on screen. If a section is edited later, the short general recording plays instead of an outdated reading. */
  function words(node) {
    var c = node.cloneNode(true);
    c.querySelectorAll('.maat,script,style').forEach(function (n) { n.remove(); });
    return (c.textContent || '').replace(/\s+/g, ' ').trim();
  }
  function hash(t) { var h = 5381; for (var i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; return h.toString(36); }

  var targets = [];
  rows.forEach(function (r) { var n = document.querySelector(r.sel); if (n) targets.push({ row: r, node: n, clip: r.clip }); });
  if (!targets.length) return;
  targets.forEach(function (t) { t.node.setAttribute('data-maat-section', ''); if (t.row.hash && t.row.fallback && hash(words(t.node)) !== t.row.hash) t.clip = t.row.fallback; });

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
  fly.type = tag.type = stop.type = 'button'; say.setAttribute('role', 'status');
  fly.innerHTML = '<svg class="maat-ring" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26"/><circle class="on" cx="28" cy="28" r="26" pathLength="100"/></svg>' + feather + '<svg class="maat-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1"/><rect x="13.5" y="5" width="4" height="14" rx="1"/></svg>';
  tag.tabIndex = -1; stop.hidden = true; ui.append(fly, tag, stop, say); document.body.appendChild(ui);
  var ring = fly.querySelector('.on');

  var audio = new Audio(), playing = null, wanted = false, target = null, peekT = 0, hideT = 0, mouse = null, turn = 0;
  audio.preload = 'none';
  var hoverable = window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  function follows() { try { return localStorage.getItem(OFF) !== 'off'; } catch (e) { return true; } }

  function paint() {
    var same = playing && target === playing.t, r = target ? resolve(target) : null, name = r ? r.label : '';
    if (same && r.clip !== playing.clip) same = false;
    var txt = same ? (wanted ? 'Pause' : 'Resume') : (window.innerWidth <= 560 ? 'Hear' : 'Hear this section');
    tag.textContent = txt; fly.setAttribute('aria-label', same ? (wanted ? 'Pause Ma’at' : 'Resume Ma’at') : 'Have Ma’at read: ' + name);
    stop.hidden = !playing; ui.classList.toggle('busy', !!playing); ui.classList.toggle('live', !!playing && wanted); ui.classList.toggle('mine', !!same);
    ring.style.strokeDashoffset = playing && audio.duration ? 100 - 100 * audio.currentTime / audio.duration : 100;
  }
  function mark(t) { document.querySelectorAll('.maat-listening').forEach(function (n) { n.classList.remove('maat-listening'); }); if (t) t.node.classList.add('maat-listening'); }
  function hush(msg) { turn++; wanted = false; playing = null; audio.pause(); audio.removeAttribute('src'); mark(null); if (msg) say.textContent = msg; paint(); }
  function run() { var n = turn; wanted = true; paint(); var p = audio.play(); if (p) p.catch(function (e) { if (n === turn && !(e && e.name === 'AbortError')) lost(); }); }
  function lost() { hush('The recording didn’t load. You can read this section on screen.'); tag.textContent = 'Recording didn’t load'; peek(3500); }
  function read(t) {
    var r = resolve(t); document.dispatchEvent(new CustomEvent('maat:quiet', { detail: 'read' }));
    hush(); playing = { t: t, clip: r.clip }; target = t; mark(t); say.textContent = 'Ma’at is reading: ' + r.label;
    audio.src = new URL('audio/' + r.clip + '.mp3?v=' + D.v, base).href; run(); place();
  }
  function press() {
    if (!target) return;
    if (playing && playing.t === target && resolve(target).clip === playing.clip) { if (wanted) { wanted = false; audio.pause(); paint(); } else run(); }
    else read(target);
  }
  audio.addEventListener('timeupdate', paint);
  audio.addEventListener('ended', function () { hush('Ma’at finished reading.'); place(); });
  audio.addEventListener('error', function () { if (wanted) lost(); });
  /* A phone call or headphone button can pause the sound; keep the button honest. */
  audio.addEventListener('pause', function () { if (wanted && !audio.ended && audio.currentTime > 0 && audio.paused) { wanted = false; paint(); } });
  audio.addEventListener('play', function () { if (playing && !wanted) { wanted = true; paint(); } });
  fly.addEventListener('click', press); tag.addEventListener('click', press);
  stop.addEventListener('click', function () { hush('Ma’at stopped.'); place(); });
  document.addEventListener('maat:quiet', function (e) { if (e.detail !== 'read' && playing) { hush(); place(); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && playing) { e.preventDefault(); e.stopImmediatePropagation(); hush('Ma’at stopped.'); place(); } }, true);
  window.addEventListener('pagehide', function () { hush(); });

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
  function aim(t) { if (!t || t === target) { place(); return; } target = t; paint(); place(); if (!hoverable) peek(2600); }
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
    if (e.pointerType === 'touch') return; if (e.target.closest && e.target.closest('.maat-float')) return;
    var t = from(e.target); if (t) aim(t);
  });
  document.addEventListener('pointermove', function (e) { mouse = e.pointerType === 'touch' ? null : { x: e.clientX, y: e.clientY }; }, { passive: true });
  document.documentElement.addEventListener('pointerleave', function () { mouse = null; });
  document.addEventListener('focusin', function (e) { if (e.target.closest && e.target.closest('.maat')) return; var t = from(e.target); if (t) aim(t); });
  /* A tap on a section brings her to it. */
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.maat')) return; var t = from(e.target); if (t) aim(t); });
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
  if (lib && window.MutationObserver) new MutationObserver(function () { if (playing && playing.t.row.library && resolve(playing.t).clip !== playing.clip) hush(); paint(); place(); }).observe(lib, { childList: true });

  /* The page's own "Ma'at follows me" switch, if it has one. */
  function setFollow(on) { try { localStorage.setItem(OFF, on ? 'on' : 'off'); } catch (e) {} document.querySelectorAll('input[data-maat-follow]').forEach(function (b) { b.checked = on; }); place(); }
  document.addEventListener('change', function (e) { if (e.target.matches && e.target.matches('input[data-maat-follow]')) setFollow(e.target.checked); });
  document.querySelectorAll('input[data-maat-follow]').forEach(function (b) { b.checked = follows(); });

  window.MaatRead = {
    has: function (clip) { return targets.some(function (t) { return t.row.clip === clip || t.row.fallback === clip; }); },
    read: function (clip) { for (var i = 0; i < targets.length; i++) if (targets[i].row.clip === clip) { read(targets[i]); return true; } return false; },
    toggleFor: function (node) { var t = from(node); if (!t) return false; target = t; press(); return true; },
    isReading: function (node) { var t = from(node); return !!(playing && wanted && t === playing.t); },
    follows: follows, words: words, hash: hash, targets: targets, state: function () { return { clip: playing && playing.clip, wanted: wanted, target: target && target.row.clip, on: ui.classList.contains('on') }; }
  };
  target = inView() || targets[0]; paint(); place(); if (!hoverable) peek(3500);
})();
