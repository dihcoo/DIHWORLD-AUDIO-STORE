/* Ma'at voice guide for DIHWorldAudio.com
   Plays recorded clips only. Nothing plays until a visitor asks, nothing is sent anywhere.
   To replace the voice: save new recordings over the files in assets/maat/audio with the same names.
   Words and links live in maat-data.js. */
(function () {
  'use strict';
  var C = window.MAAT_CLIPS, me = document.currentScript;
  if (!C || !me || window.self !== window.top) return;
  var base = new URL('.', me.src), root = new URL('../../', me.src);
  var onManuals = /\/manuals\/(index\.html)?$/.test(location.pathname);
  var feather = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 21C8 14 10 9 16 3c3 5 2 11-7 13"/><path d="M11 12l5-1M12.5 9l5-1"/></svg>';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function btn(cls, text) { var b = el('button', cls, text); b.type = 'button'; return b; }

  var ui = el('div', 'maat'), open = btn('maat-open'), panel = el('div', 'maat-panel');
  open.innerHTML = '<span class="maat-mark">' + feather + '</span>'; open.appendChild(el('span', '', 'Ask Ma’at'));
  open.setAttribute('aria-expanded', 'false');
  panel.hidden = true; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Ma’at voice guide');
  var head = el('div', 'maat-head'), mark = el('span', 'maat-mark'), name = el('div'), x = btn('maat-x', '×');
  mark.innerHTML = feather; name.appendChild(el('strong', '', 'Ma’at')); name.appendChild(el('small', '', 'Recorded guide · AI-generated voice'));
  x.setAttribute('aria-label', 'Close Ma’at'); head.append(mark, name, x);
  var body = el('div', 'maat-body'), title = el('p', 'maat-title'), text = el('p', 'maat-text'), bar = el('div', 'maat-bar'), fill = el('i');
  var ctl = el('div', 'maat-ctl'), play = btn('maat-btn main', 'Play'), stop = btn('maat-btn', 'Stop'), link = el('a', 'maat-link'), note = el('p', 'maat-note'), chips = el('div', 'maat-chips');
  bar.appendChild(fill); text.setAttribute('aria-live', 'polite'); note.setAttribute('role', 'status'); note.hidden = true;
  ctl.append(play, stop, link); var fl = el('label', 'maat-follow'), fb = el('input'); fb.type = 'checkbox'; fb.setAttribute('data-maat-follow', ''); fl.append(fb, el('span', '', 'Ma’at follows me and reads each section'));
  body.append(title, text, bar, ctl, note, chips, fl);
  var form = el('form', 'maat-ask'), input = el('input'), go = el('button', 'maat-btn main', 'Ask');
  go.type = 'submit'; input.type = 'text'; input.placeholder = 'What are you working on?'; input.setAttribute('aria-label', 'Ask Ma’at'); input.maxLength = 200; input.autocomplete = 'off';
  form.append(input, go); panel.append(head, body, form); ui.append(open, panel); document.body.appendChild(ui);

  var audio = new Audio(), current = null, wanted = false; audio.preload = 'none';
  var wel = null, wplay = btn('maat-btn main', 'Play Ma’at’s welcome'), wfill = el('i'), wnote = el('p', 'maat-note'); wnote.setAttribute('role', 'status'); wnote.hidden = true;
  function sync() { play.textContent = wanted ? 'Pause' : (audio.currentTime > 0 && !audio.ended ? 'Resume' : 'Play'); stop.hidden = !wanted && !(audio.currentTime > 0 && !audio.ended); card(); }
  function fail(e) { if (e && e.name === 'AbortError') return; wanted = false; note.textContent = 'The audio didn’t load, but you can read the answer above.'; note.hidden = false; sync(); }
  function card() {
    if (!wel) return;
    var on = current === 'welcome', mid = on && audio.currentTime > 0 && !audio.ended;
    wplay.textContent = on && wanted ? 'Pause' : (mid ? 'Resume' : 'Play Ma’at’s welcome');
    if (!on) wfill.style.width = '0';
    wnote.hidden = !on || note.hidden; wnote.textContent = 'The audio didn’t load, but you can read the welcome here.';
  }
  function start() { document.dispatchEvent(new CustomEvent('maat:quiet', { detail: 'panel' })); wanted = true; note.hidden = true; sync(); var p = audio.play(); if (p) p.catch(fail); }
  function halt() { wanted = false; audio.pause(); try { audio.currentTime = 0; } catch (e) {} fill.style.width = wfill.style.width = '0'; sync(); }
  function href(l) { return l.charAt(0) === '#' ? (document.getElementById(l.slice(1)) ? l : new URL('index.html' + l, root).href) : new URL(l, root).href; }
  function show(id, speak) {
    var c = C[id]; if (!c) return; current = id;
    wanted = false; audio.pause(); audio.src = new URL('audio/' + id + '.mp3?v=20261223d', base).href; fill.style.width = '0';
    title.textContent = c.title; text.textContent = c.text; note.hidden = true; body.scrollTop = 0;
    link.hidden = !c.link; if (c.link) { link.textContent = c.label; link.href = href(c.link); }
    sync(); if (speak) start();
  }
  audio.addEventListener('timeupdate', function () { fill.style.width = (audio.duration ? 100 * audio.currentTime / audio.duration : 0) + '%'; if (current === 'welcome') wfill.style.width = fill.style.width; });
  audio.addEventListener('ended', function () { wanted = false; sync(); });
  audio.addEventListener('error', function () { if (wanted) fail(); });
  function toggle() { if (wanted) { wanted = false; audio.pause(); sync(); } else start(); }
  /* When she starts reading a section, or a document opens, her panel goes quiet. */
  document.addEventListener('maat:quiet', function (e) { if (e.detail !== 'panel' && (wanted || audio.currentTime > 0)) halt(); });
  play.addEventListener('click', toggle);
  stop.addEventListener('click', halt);

  function currentPlugin() { try { return onManuals && typeof selected !== 'undefined' && selected && C['plug-' + selected.id] ? selected : null; } catch (e) { return null; } }
  function fillChips() {
    chips.textContent = '';
    var list = [], p = currentPlugin();
    if (p) list.push(['plug-' + p.id, 'About ' + C['plug-' + p.id].title], ['fam-' + p.family, 'Its family']);
    list.push(['go-vocals', 'Vocals'], ['go-bass', 'Low end'], ['go-drums', 'Drums'], ['go-space', 'Space'], ['go-color', 'Warmth'], ['go-mastering', 'Mastering'], ['go-sidechain', 'Sidechain'], ['sec-plugins', 'Where do I start?'], ['who', 'Who is Ma’at?']);
    list.forEach(function (i) { var b = btn('', i[1]); b.addEventListener('click', function () { show(i[0], true); }); chips.appendChild(b); });
  }
  function reveal(id, speak) { fillChips(); panel.hidden = false; open.hidden = true; open.setAttribute('aria-expanded', 'true'); if (id) show(id, speak); }
  function close() { halt(); panel.hidden = true; open.hidden = false; open.setAttribute('aria-expanded', 'false'); open.focus(); }
  /* The first tap on Ma'at speaks her welcome. After that she opens where the visitor left off. */
  open.addEventListener('click', function () {
    var first = !current; fillChips(); panel.hidden = false; open.hidden = true; open.setAttribute('aria-expanded', 'true');
    if (first) show('welcome', true); play.focus();
  });
  x.addEventListener('click', close);
  link.addEventListener('click', function () { if (link.getAttribute('href').charAt(0) === '#') close(); else halt(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.hidden && wel && wanted && !document.querySelector('.dihv.open')) { e.preventDefault(); halt(); return; } if (e.key === 'Escape' && !panel.hidden && !document.querySelector('.dihv.open')) { e.preventDefault(); e.stopImmediatePropagation(); close(); } }, true);

  /* Match a typed question to the closest recorded answer. */
  var SKIP = ' a an the i im my me is are do does did to of for in on with and or it this that what whats which how can could should would you your use using need want get have tell about make some more please plugin plugins dih work working go give explain show best good ';
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'‘]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function stem(w) { if (/^[0-9]+s$/.test(w)) return w.slice(0, -1); return w.length > 4 ? w.replace(/(ings|ing|ers|es|s)$/, '') : w; }
  var index = Object.keys(C).filter(function (id) { return id !== 'fallback'; }).map(function (id) {
    var t = norm(C[id].title), k = norm(C[id].keys);
    return { id: id, name: t, tight: t.replace(/ /g, ''), title: t.split(' ').map(stem), keys: k.split(' ').map(stem) };
  });
  function find(q) {
    var n = norm(q), tight = ' ' + n + ' ', words = n.split(' ').filter(function (w) { return w && SKIP.indexOf(' ' + w + ' ') < 0; }).map(stem), best = null, top = 0;
    index.forEach(function (c) {
      var s = 0;
      words.forEach(function (w) { if (c.keys.indexOf(w) >= 0) s += 3; else if (c.title.indexOf(w) >= 0) s += 2; });
      if (c.id.indexOf('plug-') === 0 && (tight.indexOf(' ' + c.name + ' ') >= 0 || (c.tight.length > 3 && n.replace(/ /g, '').indexOf(c.tight) >= 0))) s += c.id === 'plug-AU' || c.id === 'plug-MAAT' ? 0 : 5;
      if (c.id.indexOf('fam-') === 0 && words.indexOf('family') < 0 && words.indexOf(stem('family')) < 0) s -= 2;
      if (c.id.indexOf('go-') === 0 && s > 0) s += 1;
      if (c.id === 'go-sidechain' && /duck|side ?chain|trigger/.test(n)) s += 3;
      if (c.id === 'plug-MAAT' && tight.indexOf(' maat ') >= 0 && / (plugin|plug|master|mastering) /.test(tight)) s += 4;
      if (s > top) { top = s; best = c.id; }
    });
    return top >= 3 ? best : 'fallback';
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); if (!input.value.trim()) return; show(find(input.value), true); input.value = ''; });
  window.MAAT_FIND = find;

  /* Ma'at's welcome on the home page: her words and her voice together. Browsers block sound before a tap, so she waits for one. */
  var onHome = !!document.getElementById('control-hub'), hero = onHome && document.querySelector('.hero');
  if (hero && C.welcome) {
    wel = el('section', 'maat maat-welcome'); wel.setAttribute('aria-label', 'Welcome from Ma’at');
    var wm = el('span', 'maat-mark'), wc = el('div', 'maat-wcopy'), wb = el('div', 'maat-bar'), wr = el('div', 'maat-ctl'), wask = btn('maat-btn', 'Ask Ma’at');
    wm.innerHTML = feather; wb.appendChild(wfill); wr.append(wplay, wask);
    wc.append(el('h2', 'maat-wtitle', C.welcome.title), el('p', 'maat-text', C.welcome.text), wb, wr, wnote, el('p', 'maat-small', 'Recorded guide with an AI-generated voice. She floats beside each section. Tap her to hear it.'));
    wplay.addEventListener('click', function () { if (current === 'welcome') toggle(); else show('welcome', true); });
    wask.addEventListener('click', function () { reveal('welcome', false); input.focus(); });
    wel.append(wm, wc); hero.parentNode.insertBefore(wel, hero.nextSibling);
  }

  /* "Hear Ma'at" buttons beside each section heading on the home page. */
  if (onHome) Object.keys(C).forEach(function (id) {
    if (id.indexOf('sec-') !== 0) return;
    var key = id.slice(4), sec = key === 'families' ? document.querySelector('.canon-map') : document.getElementById(key); if (!sec) return;
    var spot = sec.querySelector('.section-heading, .manual-band-copy, .account-copy, div'); if (!spot) return;
    var wrap = el('div', 'maat'), b = btn('maat-hear'); b.innerHTML = feather; b.appendChild(el('span', '', 'Hear Ma’at'));
    b.setAttribute('aria-label', 'Hear Ma’at read: ' + C[id].title);
    b.addEventListener('click', function () { if (window.MaatRead && MaatRead.toggleFor(sec)) return; reveal(id, true); play.focus(); });
    wrap.appendChild(b); spot.appendChild(wrap);
  });
})();
