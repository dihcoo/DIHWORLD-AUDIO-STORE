// TEHUTI Signal Flow: the real signal path (from the TEHUTI engine source) and wave guides measured
// from the TEHUTI plug-in itself. No external libraries, no tracking.
(() => {
  const root = document.getElementById('pane-flow');
  if (!root) return;

  // What each control touches, stage by stage (TehutiEngine.cpp).
  const controls = {
    LOW:   { stages: ['gr', 'apply', 'field'], text: 'How far the low band (below 162 Hz) is pulled down when the key’s own low band is loud. 0 = never, 100 = fully.' },
    MID:   { stages: ['gr', 'apply', 'field'], text: 'The same for the mid band (162 Hz to 1.62 kHz), keyed by the key’s mid band.' },
    HIGH:  { stages: ['gr', 'apply', 'field'], text: 'The same for the high band (above 1.62 kHz), keyed by the key’s high band.' },
    DEPTH: { stages: ['gr', 'apply', 'field'], text: 'Scales all three ducks at once. Cut per band = key level × φ² × band amount × DEPTH (never below silence).' },
    SPEED: { stages: ['env', 'field'], text: 'How fast the key follows the drums: attack 1.6 to 4.2 ms, release 2.6 to 6.9 ms (both φ-timed). Higher is slower.' },
    MIX:   { stages: ['mix', 'field'], text: 'Blend of the ducked signal with the untouched input. 100 = fully processed.' },
    FLOWER:{ stages: ['flower', 'field'], text: 'Adds a soft 3-6-9 harmonic bloom to the ducked signal (weights 1/φ⁵, 1/φ⁶, 1/φ⁷).' },
    GAIN:  { stages: ['gm'], text: 'Gain Match: keeps the output at the input’s level so you hear the change, not loudness.' },
    POWER: { stages: ['all'], text: 'Off passes the input through untouched, with a short click-free crossfade.' }
  };
  const chips = root.querySelector('.sf-chips');
  const note = root.querySelector('.sf-note');
  const stages = [...root.querySelectorAll('[data-stage]')];
  let pinned = null;
  function show (name) {
    const c = controls[name];
    stages.forEach(s => s.classList.toggle('hot', !!c && (c.stages.includes('all') || c.stages.includes(s.dataset.stage))));
    chips.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ctl === name)));
    root.classList.toggle ('sf-active', !! c);
    note.textContent = c ? name + ': ' + c.text : 'Touch a control to see the stages it changes.';
  }
  Object.keys(controls).forEach(name => {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.ctl = name; b.textContent = name; b.setAttribute('aria-pressed', 'false');
    b.addEventListener('mouseenter', () => { if (!pinned) show (name); });
    b.addEventListener('mouseleave', () => { if (!pinned) show (null); });
    b.addEventListener('click', () => { pinned = pinned === name ? null : name; show (pinned || name); });
    chips.appendChild (b);
  });
  show (null);

  // Wave guides: measured renders.
  const canvas = root.querySelector('canvas');
  const select = root.querySelector('.sf-demos');
  const caption = root.querySelector('.sf-caption');
  const player = root.querySelector('audio');
  const abButtons = [...root.querySelectorAll('[data-ab]')];
  const colours = { low: '#ff6644', mid: '#00ccff', high: '#cc88ff', key: '#d6aa58', inp: '#7f8a99', out: '#f3eddd' };
  let data = null, current = null;

  function draw () {
    if (!data || !current) return;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = Math.round (w * dpr); canvas.height = Math.round (h * dpr);
    const g = canvas.getContext ('2d'); g.setTransform (dpr, 0, 0, dpr, 0, 0);
    g.clearRect (0, 0, w, h);
    const pad = 46, top = 8, rowKey = 46, rowWave = 92, gap = 14;
    const plotW = w - pad - 10;
    const n = current.in.length;
    const X = i => pad + plotW * i / (n - 1);
    g.font = '11px system-ui, sans-serif'; g.textBaseline = 'middle';
    // Key
    let y0 = top;
    g.fillStyle = '#9aa3b1'; g.fillText ('KEY', 4, y0 + rowKey / 2);
    if (current.keyenv.length) {
      g.fillStyle = 'rgba(214,170,88,.55)'; g.beginPath(); g.moveTo (X (0), y0 + rowKey);
      current.keyenv.forEach ((v, i) => g.lineTo (X (i), y0 + rowKey - Math.min (1, v / 0.8) * rowKey));
      g.lineTo (X (n - 1), y0 + rowKey); g.closePath(); g.fill();
    } else { g.fillStyle = '#9aa3b1'; g.fillText ('nothing routed to the sidechain', pad + 6, y0 + rowKey / 2); }
    // Waveform: input (grey) and TEHUTI (light), peak per window
    y0 += rowKey + gap;
    g.fillStyle = '#9aa3b1'; g.fillText ('SIGNAL', 4, y0 + rowWave / 2);
    const wave = (arr, col) => { g.fillStyle = col; g.beginPath(); arr.forEach ((v, i) => { const a = Math.min (1, v / 0.6) * rowWave / 2; g.rect (X (i), y0 + rowWave / 2 - a, Math.max (1, plotW / n), a * 2); }); g.fill(); };
    wave (current.in, 'rgba(127,138,153,.55)'); wave (current.out, 'rgba(243,237,221,.75)');
    // Band gain (dB, measured against the same settings with nothing on the sidechain)
    y0 += rowWave + gap;
    const rowGr = h - y0 - 22, dbMax = 18;
    g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1;
    [0, 6, 12, 18].forEach (d => { const yy = y0 + rowGr * d / dbMax; g.beginPath(); g.moveTo (pad, yy); g.lineTo (w - 10, yy); g.stroke(); g.fillStyle = '#9aa3b1'; g.fillText ((d ? '−' : '') + d + ' dB', 4, yy); });
    [['low', 0], ['mid', 1], ['high', 2]].forEach (([name, k]) => {
      g.strokeStyle = colours[name]; g.lineWidth = 1.6; g.beginPath();
      current.gr[k].forEach ((v, i) => { const yy = y0 + rowGr * Math.min (dbMax, Math.max (0, -v)) / dbMax; i ? g.lineTo (X (i), yy) : g.moveTo (X (i), yy); });
      g.stroke();
    });
    // Time axis
    g.fillStyle = '#9aa3b1';
    const secs = n * data.win_ms / 1000;
    for (let s = 0; s <= secs; s += 1) g.fillText (s + ' s', X (Math.min (n - 1, s * 1000 / data.win_ms)) - 8, h - 9);
  }

  function choose (id) {
    current = data.demos.find (d => d.id === id) || data.demos[0];
    select.value = current.id;
    const c = current.max_cut;
    caption.innerHTML = '<strong>' + current.title + '</strong> · ' + current.settings +
      '<br>Deepest cut measured: <span style="color:' + colours.low + '">LOW ' + c[0].toFixed (1) + ' dB</span> · ' +
      '<span style="color:' + colours.mid + '">MID ' + c[1].toFixed (1) + ' dB</span> · ' +
      '<span style="color:' + colours.high + '">HIGH ' + c[2].toFixed (1) + ' dB</span>';
    abButtons.forEach (b => { b.hidden = b.dataset.ab === 'key' && current.key === '-'; });
    setAB ('tehuti', false);
    draw();
  }
  function setAB (which, play) {
    const src = which === 'input' ? 'input' : which === 'key' ? 'key_' + current.key : current.id;
    abButtons.forEach (b => b.setAttribute ('aria-pressed', String (b.dataset.ab === which)));
    const t = player.currentTime || 0, wasPlaying = ! player.paused;
    player.src = 'signalflow/audio/' + src + '.m4a';
    // Keep the playback position across A/B switches; play inside the click so phones allow it.
    player.addEventListener ('loadedmetadata', () => { try { player.currentTime = Math.min (t, Math.max (0, player.duration - 0.05)); } catch (e) {} }, { once: true });
    if (play || wasPlaying) player.play().catch (() => {});
    else player.load();
  }
  abButtons.forEach (b => b.addEventListener ('click', () => setAB (b.dataset.ab, true)));
  select.addEventListener ('change', () => choose (select.value));
  window.addEventListener ('resize', draw);
  document.addEventListener ('dih-pane-shown', draw);

  fetch ('signalflow/data.json').then (r => { if (! r.ok) throw new Error (r.status); return r.json(); }).then (d => {
    data = d;
    d.demos.forEach (demo => { const o = document.createElement ('option'); o.value = demo.id; o.textContent = demo.title; select.appendChild (o); });
    choose (d.demos[0].id);
  }).catch (() => { caption.textContent = 'The measured wave guides could not load in this preview.'; });
})();
