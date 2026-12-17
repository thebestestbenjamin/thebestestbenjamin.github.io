(function () {
  'use strict';

  var W = 800, H = 400, GROUND = 340, GRAV = 1900;

  /* ---------- fighters ---------- */
  var CHARS = [
    { name: 'Brick', role: 'Bruiser', hp: 150, speed: 200, dmg: 9, reach: 66, w: 44, hair: 'flat',
      col: '#c4703a', col2: '#6e4126', acc: '#e3a04b',
      sp: { type: 'slam', name: 'Quake', dmg: 18, cd: 5, desc: 'Slam the ground and hit anyone standing close. Jump to dodge it.' } },
    { name: 'Zip', role: 'Rusher', hp: 90, speed: 380, dmg: 5, reach: 52, w: 30, hair: 'band',
      col: '#3bbf7a', col2: '#1f6b46', acc: '#ffe14d',
      sp: { type: 'dash', name: 'Streak', dmg: 12, cd: 3, desc: 'Rush across the arena and strike whoever is in the way.' } },
    { name: 'Ember', role: 'Zoner', hp: 100, speed: 270, dmg: 6, reach: 58, w: 32, hair: 'flame',
      col: '#e5473a', col2: '#7d2420', acc: '#ffb02e',
      sp: { type: 'proj', name: 'Fireball', dmg: 14, cd: 2.6, speed: 520, pcol: '#ff7a2e', r: 13, desc: 'Throws a fireball straight ahead.' } },
    { name: 'Frost', role: 'Controller', hp: 110, speed: 250, dmg: 6, reach: 58, w: 34, hair: 'spikes',
      col: '#5aa9e6', col2: '#2c5f8f', acc: '#cfeeff',
      sp: { type: 'proj', name: 'Ice shard', dmg: 8, cd: 3.4, speed: 430, pcol: '#bff0ff', r: 11, slow: 2, desc: 'Slows the target for 2 seconds.' } },
    { name: 'Volt', role: 'Sniper', hp: 95, speed: 320, dmg: 6, reach: 56, w: 30, hair: 'bolt',
      col: '#f2c230', col2: '#8a6a10', acc: '#fff3a0',
      sp: { type: 'proj', name: 'Zap', dmg: 10, cd: 1.7, speed: 900, pcol: '#fff58a', r: 8, desc: 'A very fast bolt with a short cooldown.' } },
    { name: 'Shade', role: 'Assassin', hp: 100, speed: 300, dmg: 7, reach: 56, w: 30, hair: 'hood',
      col: '#5a4a8a', col2: '#2b2347', acc: '#9a7be0',
      sp: { type: 'blink', name: 'Backstab', dmg: 13, cd: 4, desc: 'Teleports behind the target and strikes from behind.' } },
    { name: 'Gale', role: 'Pusher', hp: 100, speed: 290, dmg: 6, reach: 58, w: 32, hair: 'tuft',
      col: '#7fd6c4', col2: '#2f7a6c', acc: '#e6fff9',
      sp: { type: 'proj', name: 'Gust', dmg: 5, cd: 3, speed: 600, pcol: '#d9fff6', r: 16, kb: 900, desc: 'A wind blast that throws the target far back.' } },
    { name: 'Moss', role: 'Healer', hp: 110, speed: 240, dmg: 6, reach: 58, w: 34, hair: 'leaf',
      col: '#6aa84f', col2: '#35602a', acc: '#b9e07a',
      sp: { type: 'heal', name: 'Bloom', dmg: 0, heal: 22, cd: 9, desc: 'Restores 22 health. Long cooldown.' } },
    { name: 'Nova', role: 'Gunner', hp: 100, speed: 280, dmg: 6, reach: 58, w: 32, hair: 'visor',
      col: '#e0409a', col2: '#7a1f50', acc: '#ffd0ec',
      sp: { type: 'proj3', name: 'Triple shot', dmg: 5, cd: 3.5, speed: 650, pcol: '#ff9ad2', r: 7, desc: 'Fires three bolts at head, chest and feet height.' } },
    { name: 'Rex', role: 'Spinner', hp: 120, speed: 260, dmg: 7, reach: 58, w: 36, hair: 'mohawk',
      col: '#c9ced8', col2: '#6b7180', acc: '#ff4d4d',
      sp: { type: 'spin', name: 'Whirlwind', dmg: 12, cd: 3.5, desc: 'A spinning strike that hits both sides at once.' } },
    { name: 'Hex', role: 'Trickster', hp: 95, speed: 290, dmg: 6, reach: 56, w: 30, hair: 'hat',
      col: '#2f3a6b', col2: '#171c38', acc: '#ffd24d',
      sp: { type: 'swap', name: 'Switcheroo', dmg: 4, cd: 5, desc: 'Swaps places with the target and stuns them for half a second.' } },
    { name: 'Boomer', role: 'Demolition', hp: 140, speed: 210, dmg: 8, reach: 60, w: 40, hair: 'helmet',
      col: '#8a8f3a', col2: '#4a4d1e', acc: '#d9d27a',
      sp: { type: 'proj', name: 'Rocket', dmg: 20, cd: 6, speed: 330, pcol: '#ffb347', r: 18, kb: 560, boom: true, desc: 'A slow rocket that hits hard and explodes.' } },
    { name: 'Phantom', role: 'Ghost', hp: 90, speed: 340, dmg: 6, reach: 56, w: 30, hair: 'wisp',
      col: '#e8e4f7', col2: '#8c84b0', acc: '#a6f0ff',
      sp: { type: 'phase', name: 'Vanish', dmg: 0, cd: 6, desc: 'Cannot be hurt for 1.2 seconds.' } },
    { name: 'Bruno', role: 'Berserker', hp: 130, speed: 230, dmg: 8, reach: 62, w: 42, hair: 'horns',
      col: '#5b2430', col2: '#2e1118', acc: '#ff5c5c',
      sp: { type: 'rage', name: 'Rage', dmg: 0, cd: 10, desc: 'For 5 seconds, hits 50% harder and moves faster.' } },
    { name: 'Anchor', role: 'Grappler', hp: 120, speed: 250, dmg: 7, reach: 58, w: 36, hair: 'cap',
      col: '#2a7f9e', col2: '#144356', acc: '#f2e6c8',
      sp: { type: 'proj', name: 'Chain hook', dmg: 7, cd: 4, speed: 800, pcol: '#d9dde3', r: 9, kb: 700, pull: true, desc: 'Hooks the target and drags them to you.' } },
    { name: 'Rumble', role: 'Quaker', hp: 115, speed: 240, dmg: 7, reach: 58, w: 36, hair: 'afro',
      col: '#c9a46a', col2: '#6a5030', acc: '#4a3020',
      sp: { type: 'proj', name: 'Ground wave', dmg: 11, cd: 4, speed: 480, pcol: '#d8b97a', r: 14, py: 14, desc: 'A low wave along the floor. Jump over it.' } },
    { name: 'Jet', role: 'Leaper', hp: 100, speed: 310, dmg: 6, reach: 56, w: 30, hair: 'ponytail',
      col: '#ff8c3a', col2: '#8a4a14', acc: '#ffe0b0',
      sp: { type: 'leap', name: 'Dive bomb', dmg: 16, cd: 4.5, desc: 'Leap across the arena and crash down on landing.' } },
    { name: 'Dusk', role: 'Vampire', hp: 105, speed: 280, dmg: 6, reach: 56, w: 32, hair: 'slick',
      col: '#7a1f3d', col2: '#3a0e1d', acc: '#1a1a22',
      sp: { type: 'drain', name: 'Life drain', dmg: 9, cd: 5, desc: 'Hits up close and heals you for the damage dealt.' } },
    { name: 'Hawk', role: 'Archer', hp: 95, speed: 300, dmg: 6, reach: 56, w: 30, hair: 'feather',
      col: '#a87b4f', col2: '#5a3e22', acc: '#e8d8a8',
      sp: { type: 'proj', name: 'Arrow', dmg: 12, cd: 3, speed: 1100, pcol: '#f3ead0', r: 6, pierce: true, desc: 'A very fast arrow that flies right through.' } },
    { name: 'Nimbus', role: 'Storm', hp: 100, speed: 270, dmg: 6, reach: 58, w: 32, hair: 'cloud',
      col: '#6c7a96', col2: '#363e52', acc: '#ffe14d',
      sp: { type: 'proj', name: 'Thunderclap', dmg: 8, cd: 5, speed: 650, pcol: '#ffe14d', r: 10, stun: 0.9, desc: 'Stuns the target for almost a second.' } }
  ];
  var P = [
    { col: '#ff6a3d', name: 'P1', k: { left: 'KeyA', right: 'KeyD', jump: 'KeyW', atk: 'KeyF', sp: 'KeyG' } },
    { col: '#3dc9ff', name: 'P2', k: { left: 'ArrowLeft', right: 'ArrowRight', jump: 'ArrowUp', atk: 'KeyK', sp: 'KeyL' } }
  ];

  var $ = function (id) { return document.getElementById(id); };
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- canvas ---------- */
  var cv = $('c'), ctx = cv.getContext('2d'), stageEl = cv.parentNode, sc = 1;
  function resize() {
    var r = stageEl.getBoundingClientRect();
    if (r.width < 2) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(r.width * dpr);
    cv.height = Math.round(cv.width / 2);
    sc = cv.width / W;
  }
  if (window.ResizeObserver) new ResizeObserver(resize).observe(stageEl);
  window.addEventListener('resize', resize);

  /* ---------- audio ---------- */
  var ac = null;
  function audio() {
    if (ac === null) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ac = false; } }
    if (ac && ac.state === 'suspended') { try { ac.resume(); } catch (e) {} }
    return ac;
  }
  function tone(f0, f1, d, type, v) {
    var a = audio(); if (!a) return;
    try {
      var o = a.createOscillator(), g = a.createGain(), n = a.currentTime;
      o.type = type || 'square';
      o.frequency.setValueAtTime(f0, n);
      o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), n + d);
      g.gain.setValueAtTime(v || 0.05, n);
      g.gain.exponentialRampToValueAtTime(0.0001, n + d);
      o.connect(g); g.connect(a.destination);
      o.start(); o.stop(n + d);
    } catch (e) {}
  }

  /* ---------- background (drawn once) ---------- */
  function mulberry(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var bg = document.createElement('canvas'); bg.width = W; bg.height = H;
  (function () {
    var g = bg.getContext('2d'), r = mulberry(7), i, x, h, w;
    var sky = g.createLinearGradient(0, 0, 0, GROUND);
    sky.addColorStop(0, '#150d2b'); sky.addColorStop(0.6, '#4a2350'); sky.addColorStop(1, '#d9694a');
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,214,170,0.9)'; g.beginPath(); g.arc(590, 150, 36, 0, 7); g.fill();
    var layers = [{ c: '#2a1a3f', min: 90, max: 190, wn: 60, wx: 110 }, { c: '#1a1129', min: 60, max: 150, wn: 70, wx: 130 }];
    layers.forEach(function (L, li) {
      x = -20;
      while (x < W + 20) {
        w = L.wn + r() * (L.wx - L.wn); h = L.min + r() * (L.max - L.min);
        g.fillStyle = L.c; g.fillRect(x, GROUND - h, w, h);
        if (li === 1) {
          for (var yy = GROUND - h + 12; yy < GROUND - 10; yy += 16) {
            for (var xx = x + 8; xx < x + w - 10; xx += 14) {
              if (r() < 0.28) { g.fillStyle = r() < 0.5 ? 'rgba(255,220,150,0.75)' : 'rgba(120,200,255,0.6)'; g.fillRect(xx, yy, 6, 8); }
            }
          }
        }
        x += w + 4;
      }
    });
    g.fillStyle = '#2a2530'; g.fillRect(0, GROUND, W, H - GROUND);
    g.fillStyle = '#5a5066'; g.fillRect(0, GROUND, W, 3);
    g.strokeStyle = 'rgba(255,255,255,0.07)'; g.lineWidth = 2;
    for (i = -4; i < 14; i++) { g.beginPath(); g.moveTo(i * 70 + 20, GROUND + 3); g.lineTo(i * 100 - 100, H); g.stroke(); }
    g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, GROUND + 3, W, 10);
    g.fillStyle = '#ff4fa3'; g.fillRect(60, 120, 90, 26);
    g.fillStyle = '#16111f'; g.font = '16px "Russo One", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('NOODLES', 105, 134);
  })();

  /* ---------- drawing a fighter ---------- */
  function drawFighter(g, ch, x, y, face, s) {
    g.save(); g.translate(x, y); g.scale(face, 1);
    if (s.ko > 0) { g.translate(0, -16 * Math.min(1, s.ko * 5)); g.rotate(-Math.PI / 2 * Math.min(1, s.ko * 5)); }
    var w = ch.w, t = s.t, skin = '#e8b98f', air = s.air;
    var bob = air ? -2 : Math.sin(t * (s.moving ? 12 : 3)) * (s.moving ? 2.5 : 1.2);
    var step = (s.moving && !air) ? Math.sin(t * 14) * 7 : 0;
    g.lineCap = 'round'; g.lineJoin = 'round';
    // back arm
    g.strokeStyle = ch.col2; g.lineWidth = 9;
    g.beginPath(); g.moveTo(-w / 2 + 6, -66 + bob); g.lineTo(-w / 2 - 6, -44 + bob); g.stroke();
    // legs
    g.fillStyle = ch.col2;
    if (air) { g.fillRect(-w / 2 + 3, -36, 11, 28); g.fillRect(w / 2 - 14, -32, 11, 24); }
    else { g.fillRect(-w / 2 + 3 + step, -36, 11, 36); g.fillRect(w / 2 - 14 - step, -36, 11, 36); }
    g.fillStyle = '#15151b';
    if (!air) { g.fillRect(-w / 2 + 1 + step, -6, 16, 6); g.fillRect(w / 2 - 16 - step, -6, 16, 6); }
    else { g.fillRect(-w / 2 + 1, -10, 16, 6); g.fillRect(w / 2 - 16, -10, 16, 6); }
    // torso
    g.fillStyle = s.hit ? '#ffffff' : ch.col;
    g.beginPath(); g.rect(-w / 2, -82 + bob, w, 50); g.fill();
    g.fillStyle = s.hit ? '#ffffff' : ch.acc; g.fillRect(-w / 2, -40 + bob, w, 6);
    if (ch.hair === 'flat') {
      g.fillStyle = ch.col2; g.fillRect(-w / 2 - 5, -84 + bob, 11, 14); g.fillRect(w / 2 - 6, -84 + bob, 11, 14);
    }
    // front arm
    var armY = -68 + bob;
    g.strokeStyle = skin; g.lineWidth = 9;
    var ex, ey;
    if (s.atk >= 0) { ex = w / 2 + 2 + 14 + Math.sin(s.atk * Math.PI) * ch.reach * 0.75; ey = armY; }
    else { ex = w / 2 + 6; ey = -46 + bob; }
    g.beginPath(); g.moveTo(w / 2 - 6, armY); g.lineTo(ex, ey); g.stroke();
    g.fillStyle = ch.acc; g.beginPath(); g.arc(ex, ey, 7, 0, 7); g.fill();
    // head
    var hx = 3, hy = -94 + bob;
    g.fillStyle = skin; g.beginPath(); g.arc(hx, hy, 13, 0, 7); g.fill();
    var h = ch.hair;
    g.fillStyle = ch.acc;
    if (h === 'flat') { g.fillRect(hx - 14, hy - 15, 28, 9); }
    else if (h === 'band') {
      g.fillRect(hx - 14, hy - 8, 28, 5);
      g.beginPath(); g.moveTo(hx - 14, hy - 8); g.lineTo(hx - 32, hy - 6 + Math.sin(t * 12) * 4); g.lineTo(hx - 14, hy - 2); g.fill();
    } else if (h === 'flame') {
      for (var i = -1; i <= 1; i++) {
        var tipY = hy - 28 - (i === 0 ? 8 : 0) + Math.sin(t * 14 + i * 2) * 3;
        g.beginPath(); g.moveTo(hx + i * 9 - 7, hy - 8); g.lineTo(hx + i * 9, tipY); g.lineTo(hx + i * 9 + 7, hy - 8); g.fill();
      }
    } else if (h === 'spikes') {
      for (var j = 0; j < 4; j++) {
        var bx = hx - 12 + j * 8;
        g.beginPath(); g.moveTo(bx - 4, hy - 8); g.lineTo(bx + 1, hy - 26 - (j % 2) * 7); g.lineTo(bx + 6, hy - 8); g.fill();
      }
    } else if (h === 'bolt') {
      g.beginPath(); g.moveTo(hx - 10, hy - 8); g.lineTo(hx - 2, hy - 30); g.lineTo(hx, hy - 20); g.lineTo(hx + 10, hy - 34); g.lineTo(hx + 8, hy - 10); g.closePath(); g.fill();
    } else if (h === 'hood') {
      g.fillStyle = ch.col2; g.beginPath(); g.arc(hx, hy, 15, Math.PI, 0); g.fill();
      g.fillRect(hx - 14, hy - 1, 28, 14);
      g.fillStyle = ch.acc;
      g.beginPath(); g.moveTo(hx - 12, hy + 6); g.lineTo(hx - 34, hy + 2 + Math.sin(t * 10) * 5); g.lineTo(hx - 30, hy + 14 + Math.sin(t * 10) * 4); g.lineTo(hx - 12, hy + 12); g.fill();
    } else if (h === 'tuft') {
      g.strokeStyle = ch.acc; g.lineWidth = 5; g.beginPath(); g.arc(hx, hy - 16, 8, Math.PI * 0.9, Math.PI * 2.5); g.stroke();
    } else if (h === 'leaf') {
      g.beginPath(); g.ellipse(hx - 6, hy - 18, 9, 5, -0.5, 0, 7); g.fill();
      g.beginPath(); g.ellipse(hx + 7, hy - 19, 9, 5, 0.5, 0, 7); g.fill();
    } else if (h === 'visor') {
      g.fillStyle = ch.col2; g.beginPath(); g.arc(hx, hy, 14, Math.PI, 0); g.fill();
      g.fillStyle = ch.acc; g.fillRect(hx - 2, hy - 7, 17, 6);
      g.fillStyle = '#8fe8ff'; g.fillRect(hx + 4, hy - 6, 10, 4);
    } else if (h === 'mohawk') {
      for (var m = 0; m < 5; m++) {
        g.beginPath(); g.moveTo(hx - 12 + m * 6, hy - 11); g.lineTo(hx - 9 + m * 6, hy - 27 - (m === 2 ? 6 : 0) + Math.sin(t * 8 + m) * 1.5); g.lineTo(hx - 6 + m * 6, hy - 11); g.fill();
      }
    } else if (h === 'hat') {
      g.fillStyle = ch.col2; g.fillRect(hx - 17, hy - 12, 34, 5);
      g.beginPath(); g.moveTo(hx - 11, hy - 10); g.lineTo(hx + 2, hy - 38); g.lineTo(hx + 11, hy - 10); g.fill();
      g.fillStyle = ch.acc; g.fillRect(hx - 11, hy - 16, 22, 4);
    } else if (h === 'helmet') {
      g.fillStyle = ch.acc; g.beginPath(); g.arc(hx, hy - 1, 15, Math.PI, 0); g.fill();
      g.fillStyle = ch.col2; g.fillRect(hx - 16, hy - 3, 32, 5);
    } else if (h === 'wisp') {
      g.strokeStyle = ch.acc; g.lineWidth = 4;
      for (var wi = -1; wi <= 1; wi++) {
        g.beginPath(); g.moveTo(hx + wi * 7, hy - 10);
        g.quadraticCurveTo(hx + wi * 7 + Math.sin(t * 6 + wi) * 7, hy - 20, hx + wi * 7 + Math.sin(t * 5 + wi) * 9, hy - 31);
        g.stroke();
      }
    } else if (h === 'horns') {
      g.beginPath(); g.moveTo(hx - 12, hy - 6); g.quadraticCurveTo(hx - 21, hy - 16, hx - 14, hy - 31); g.quadraticCurveTo(hx - 10, hy - 16, hx - 6, hy - 10); g.fill();
      g.beginPath(); g.moveTo(hx + 12, hy - 6); g.quadraticCurveTo(hx + 21, hy - 16, hx + 14, hy - 31); g.quadraticCurveTo(hx + 10, hy - 16, hx + 6, hy - 10); g.fill();
    } else if (h === 'cap') {
      g.beginPath(); g.arc(hx, hy - 2, 14, Math.PI, 0); g.fill();
      g.fillStyle = ch.col2; g.fillRect(hx - 14, hy - 8, 28, 4);
      g.fillStyle = ch.acc; g.fillRect(hx + 2, hy - 5, 17, 3);
    } else if (h === 'afro') {
      g.beginPath(); g.arc(hx, hy - 14, 15, 0, 7); g.fill();
      g.beginPath(); g.arc(hx - 11, hy - 9, 9, 0, 7); g.fill();
      g.beginPath(); g.arc(hx + 11, hy - 9, 9, 0, 7); g.fill();
    } else if (h === 'ponytail') {
      g.beginPath(); g.arc(hx, hy - 1, 14, Math.PI, 0); g.fill();
      g.beginPath(); g.moveTo(hx - 12, hy - 8); g.quadraticCurveTo(hx - 31, hy - 5 + Math.sin(t * 8) * 5, hx - 26, hy + 14); g.quadraticCurveTo(hx - 22, hy, hx - 12, hy - 2); g.fill();
    } else if (h === 'slick') {
      g.beginPath(); g.arc(hx, hy - 1, 14, Math.PI, 0); g.fill();
      g.fillRect(hx - 14, hy - 2, 5, 11);
      g.beginPath(); g.moveTo(hx - 14, hy - 8); g.lineTo(hx - 24, hy - 2); g.lineTo(hx - 12, hy - 1); g.fill();
    } else if (h === 'feather') {
      g.fillRect(hx - 14, hy - 8, 28, 4);
      g.fillStyle = '#e04b3a'; g.beginPath(); g.ellipse(hx - 13, hy - 17, 4, 12, -0.4, 0, 7); g.fill();
    } else if (h === 'cloud') {
      g.fillStyle = '#dfe5f2';
      g.beginPath(); g.arc(hx - 9, hy - 17, 8, 0, 7); g.fill();
      g.beginPath(); g.arc(hx + 1, hy - 22, 10, 0, 7); g.fill();
      g.beginPath(); g.arc(hx + 11, hy - 16, 8, 0, 7); g.fill();
      g.fillStyle = ch.acc; g.beginPath(); g.moveTo(hx + 4, hy - 14); g.lineTo(hx - 3, hy - 4); g.lineTo(hx + 1, hy - 4); g.lineTo(hx - 3, hy + 3); g.lineTo(hx + 8, hy - 7); g.lineTo(hx + 3, hy - 7); g.closePath(); g.fill();
    }
    // eye
    g.fillStyle = '#fff'; g.beginPath(); g.arc(hx + 6, hy - 1, 3.4, 0, 7); g.fill();
    g.fillStyle = '#111'; g.beginPath(); g.arc(hx + 7.2, hy - 1, 1.7, 0, 7); g.fill();
    g.restore();
  }

  /* ---------- select screen ---------- */
  var sel = [0, 3], locked = [false, false], lockT = 0;
  var cards = [], pctx = [];
  (function buildRoster() {
    var ro = $('roster');
    function bar(label, v) {
      return '<div class="row"><span>' + label + '</span><span class="meter"><i style="width:' + Math.round(clamp(v, 0.05, 1) * 100) + '%"></i></span></div>';
    }
    CHARS.forEach(function (c, i) {
      var d = document.createElement('div');
      d.className = 'card';
      d.innerHTML = '<span class="badge b1">P1</span><span class="badge b2">P2</span>' +
        '<canvas width="168" height="252"></canvas>' +
        '<h3>' + c.name + '</h3><p class="role">' + c.role + '</p>' +
        '<div class="stats">' + bar('HP', c.hp / 150) + bar('SPD', c.speed / 380) + bar('PWR', c.dmg / 9) + '</div>' +
        '<div class="sp"><strong>' + c.sp.name + '.</strong> ' + c.sp.desc + '</div>';
      ro.appendChild(d); cards.push(d);
      pctx.push(d.querySelector('canvas').getContext('2d'));
    });
  })();
  function refreshSelect() {
    cards.forEach(function (d, i) {
      d.classList.toggle('c1', sel[0] === i); d.classList.toggle('c2', sel[1] === i);
      d.classList.toggle('l1', locked[0] && sel[0] === i); d.classList.toggle('l2', locked[1] && sel[1] === i);
    });
    [0, 1].forEach(function (p) {
      $('s' + (p + 1)).innerHTML = '<b>' + P[p].name + ': ' + CHARS[sel[p]].name + '</b><span>' +
        (locked[p] ? 'Locked in. Press ' + (p ? 'K' : 'F') + ' to change.' : (p ? 'Use ← → to pick, K to lock in.' : 'Use A D to pick, F to lock in.')) + '</span>';
    });
  }
  function drawPreviews() {
    for (var i = 0; i < CHARS.length; i++) {
      var g = pctx[i];
      g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, 84, 126);
      g.save(); g.translate(0, 0); g.scale(0.82, 0.82);
      drawFighter(g, CHARS[i], 51, 148, 1, { t: t + i * 0.7, atk: -1, hit: false, air: false, moving: false, ko: 0 });
      g.restore();
    }
  }

  /* ---------- match state ---------- */
  var state = 'select', t = 0, last = performance.now();
  var F = [], projs = [], parts = [], pops = [], rings = [];
  var wins = [0, 0], round = 1, timer = 60, cd = 0, endT = 0, shake = 0, banner = null;
  var keys = {}, pressed = {};

  function mk(i, ch) {
    return { i: i, ch: ch, x: 0, y: GROUND, vx: 0, vy: 0, kb: 0, face: i ? -1 : 1, hp: ch.hp, trail: ch.hp,
             atkCd: 0, atkT: 0, spCd: 1.5, stunT: 0, hitT: 0, slowT: 0, invT: 0, dashT: 0, dashDir: 1, dashHit: false,
             koT: 0, buffT: 0, leaping: false };
  }
  function startMatch() {
    F = [mk(0, CHARS[sel[0]]), mk(1, CHARS[sel[1]])];
    wins = [0, 0]; round = 1;
    $('select').hidden = true; $('fight').hidden = false; $('overlay').hidden = true;
    resize();
    startRound();
  }
  function startRound() {
    [200, 600].forEach(function (x, i) {
      var f = F[i];
      f.x = x; f.y = GROUND; f.vx = f.vy = f.kb = 0; f.hp = f.ch.hp; f.trail = f.hp; f.face = i ? -1 : 1;
      f.atkCd = f.atkT = f.stunT = f.hitT = f.slowT = f.invT = f.dashT = f.koT = 0; f.spCd = 1.5; f.buffT = 0; f.leaping = false;
    });
    projs = []; parts = []; pops = []; rings = []; timer = 60; cd = 3; state = 'countdown'; banner = null;
  }
  function toSelect() {
    state = 'select'; locked = [false, false]; lockT = 0;
    $('fight').hidden = true; $('select').hidden = false; refreshSelect();
  }
  function endRound(w, why) {
    if (w >= 0) wins[w]++;
    state = 'roundEnd'; endT = 2.4; shake = reduced ? 0 : 10;
    banner = { text: why, sub: w < 0 ? 'Draw. Go again.' : P[w].name + ' (' + F[w].ch.name + ') takes the round', t: 2.4 };
    tone(220, 50, 0.6, 'sawtooth', 0.08);
  }
  function endMatch() {
    state = 'matchEnd';
    var w = wins[0] > wins[1] ? 0 : 1;
    $('ovTitle').textContent = F[w].ch.name + ' wins';
    $('ovTitle').style.color = P[w].col;
    $('ovBody').textContent = P[w].name + ' takes the match ' + wins[w] + ' to ' + wins[1 - w] + '.';
    $('overlay').hidden = false;
    tone(440, 880, 0.3, 'triangle', 0.07);
  }

  /* ---------- effects ---------- */
  function burst(n, x, y, col, spread, up, size, life, g) {
    for (var i = 0; i < n; i++) {
      var l = (life || 0.4) * (0.6 + Math.random() * 0.7);
      parts.push({ x: x, y: y, vx: (Math.random() - 0.5) * spread, vy: -Math.random() * up, g: g === undefined ? 900 : g,
                   life: l, max: l, col: col, s: (size || 3) * (0.7 + Math.random() * 0.8) });
    }
  }
  function pop(text, col, x, y) { pops.push({ text: text, col: col, x: x, y: y, t: 0 }); }

  /* ---------- combat ---------- */
  function hit(def, dmg, dir, kb, slow) {
    if (def.hp <= 0 || def.invT > 0 || def.dashT > 0) return 0;
    def.stunT = 0.22; def.hitT = 0.14;
    if (slow) def.slowT = slow;
    shake = reduced ? 0 : Math.max(shake, 4 + dmg * 0.4);
    burst(10, def.x, def.y - 52, '#ffe6b0', 300, 220, 3.2, 0.35);
    tone(160, 60, 0.12, 'sawtooth', 0.07);
    def.hp = Math.max(0, def.hp - dmg);
    def.kb = dir * kb;
    pop(String(Math.max(1, Math.round(dmg))), '#ffd27a', def.x, def.y - 112);
    return 1;
  }
  function useSpecial(f, o) {
    var s = f.ch.sp;
    f.spCd = s.cd; f.atkT = 0.2;
    if (s.type === 'proj') {
      projs.push({ owner: f.i, x: f.x + f.face * 30, y: f.y - (s.py || 52), vx: f.face * s.speed, dmg: s.dmg, col: s.pcol, r: s.r, slow: s.slow || 0, kb: s.kb || 260, boom: !!s.boom, pull: !!s.pull, stun: s.stun || 0, pierce: !!s.pierce, done: false });
      tone(500, 900, 0.14, 'triangle', 0.05);
    } else if (s.type === 'dash') {
      f.dashT = 0.24; f.dashDir = f.face; f.dashHit = false;
      tone(300, 1000, 0.2, 'sawtooth', 0.04);
    } else if (s.type === 'slam') {
      rings.push({ x: f.x, y: GROUND, r: 10, max: 150, col: f.ch.acc });
      shake = reduced ? 0 : Math.max(shake, 8);
      burst(14, f.x, GROUND, '#cfc3b0', 500, 200, 3, 0.5);
      tone(120, 40, 0.3, 'sawtooth', 0.09);
      if (o.y >= GROUND - 6 && Math.abs(o.x - f.x) < 150) hit(o, s.dmg, o.x >= f.x ? 1 : -1, 520);
    } else if (s.type === 'blink') {
      burst(14, f.x, f.y - 40, f.ch.acc, 260, 200, 3, 0.5, 200);
      f.x = clamp(o.x - o.face * 62, 30, W - 30); f.y = o.y; f.vy = 0;
      burst(14, f.x, f.y - 40, f.ch.acc, 260, 200, 3, 0.5, 200);
      tone(900, 200, 0.18, 'square', 0.04);
      hit(o, s.dmg, o.x >= f.x ? 1 : -1, 380);
    } else if (s.type === 'proj3') {
      [-22, -54, -86].forEach(function (dy) {
        projs.push({ owner: f.i, x: f.x + f.face * 30, y: f.y + dy, vx: f.face * s.speed, dmg: s.dmg, col: s.pcol, r: s.r, slow: 0, kb: 200, boom: false });
      });
      tone(700, 1200, 0.16, 'square', 0.04);
    } else if (s.type === 'spin') {
      rings.push({ x: f.x, y: f.y - 40, r: 10, max: 110, col: f.ch.acc });
      shake = reduced ? 0 : Math.max(shake, 4);
      tone(300, 700, 0.25, 'sawtooth', 0.05);
      if (Math.abs(o.x - f.x) < 100 && Math.abs(o.y - f.y) < 80) hit(o, s.dmg, o.x >= f.x ? 1 : -1, 430);
    } else if (s.type === 'swap') {
      burst(12, f.x, f.y - 40, f.ch.acc, 240, 200, 3, 0.5, 200);
      burst(12, o.x, o.y - 40, f.ch.acc, 240, 200, 3, 0.5, 200);
      var sx0 = f.x, sy0 = f.y;
      f.x = o.x; f.y = o.y; o.x = sx0; o.y = sy0; f.vy = 0; o.vy = 0;
      hit(o, s.dmg, 0, 0);
      o.stunT = 0.55;
      tone(900, 300, 0.2, 'triangle', 0.05);
    } else if (s.type === 'phase') {
      f.invT = 1.2;
      burst(16, f.x, f.y - 50, f.ch.acc, 260, 220, 3, 0.6, -80);
      tone(800, 300, 0.3, 'sine', 0.05);
    } else if (s.type === 'rage') {
      f.buffT = 5;
      burst(18, f.x, f.y - 50, '#ff5c5c', 300, 260, 3.5, 0.6);
      pop('RAGE', '#ff7a7a', f.x, f.y - 112);
      tone(120, 300, 0.35, 'sawtooth', 0.07);
    } else if (s.type === 'leap') {
      f.vy = -820; f.kb = f.face * 1000; f.leaping = true;
      tone(300, 900, 0.2, 'triangle', 0.05);
    } else if (s.type === 'drain') {
      var near = Math.abs(o.x - f.x) < 150 && Math.abs(o.y - f.y) < 80;
      rings.push({ x: near ? o.x : f.x + f.face * 60, y: near ? o.y - 40 : f.y - 40, r: 8, max: 70, col: '#ff4d6d' });
      tone(200, 600, 0.3, 'sawtooth', 0.05);
      if (near && hit(o, s.dmg, o.x >= f.x ? 1 : -1, 220)) {
        f.hp = Math.min(f.ch.hp, f.hp + s.dmg);
        burst(14, o.x, o.y - 50, '#ff4d6d', 200, 200, 3, 0.6, -40);
        pop('+' + s.dmg, '#8be06a', f.x, f.y - 112);
      }
    } else if (s.type === 'heal') {
      f.hp = Math.min(f.ch.hp, f.hp + s.heal);
      burst(18, f.x, f.y - 20, '#8be06a', 140, 260, 3.5, 0.9, -60);
      pop('+' + s.heal, '#8be06a', f.x, f.y - 112);
      tone(500, 1000, 0.3, 'triangle', 0.05);
    }
  }
  function leapLand(f, o) {
    rings.push({ x: f.x, y: GROUND, r: 10, max: 130, col: f.ch.acc });
    shake = reduced ? 0 : Math.max(shake, 8);
    burst(14, f.x, GROUND, '#cfc3b0', 500, 200, 3, 0.5);
    tone(140, 50, 0.3, 'sawtooth', 0.08);
    if (o.y >= GROUND - 6 && Math.abs(o.x - f.x) < 110) hit(o, f.ch.sp.dmg, o.x >= f.x ? 1 : -1, 480);
  }
  function updateFighter(f, o, dt, act) {
    var ch = f.ch, k = P[f.i].k;
    f.atkCd -= dt; f.spCd = Math.max(0, f.spCd - dt); f.atkT -= dt; f.slowT -= dt; f.hitT -= dt; f.invT -= dt; f.stunT -= dt; f.buffT -= dt;
    if (f.hp <= 0) f.koT += dt;
    var grounded = f.y >= GROUND;
    if (f.dashT > 0) {
      f.dashT -= dt; f.x += f.dashDir * 1100 * dt; f.face = f.dashDir;
      burst(2, f.x, f.y - 40, ch.acc, 40, 20, 5, 0.25, 0);
      if (!f.dashHit && Math.abs(o.x - f.x) < 34 && Math.abs(o.y - f.y) < 80) {
        f.dashHit = true; hit(o, ch.sp.dmg, f.dashDir, 460); f.dashT = Math.min(f.dashT, 0.05);
      }
    } else {
      f.face = o.x >= f.x ? 1 : -1;
      f.vx = 0;
      if (act && f.hp > 0 && f.stunT <= 0) {
        var dir = (keys[k.right] ? 1 : 0) - (keys[k.left] ? 1 : 0);
        f.vx = dir * ch.speed * (f.slowT > 0 ? 0.55 : 1) * (f.buffT > 0 ? 1.3 : 1);
        if (pressed[k.jump] && grounded) {
          f.vy = -700; burst(5, f.x, GROUND, '#9a93a6', 140, 60, 2.5, 0.3);
          tone(300, 560, 0.1, 'square', 0.03);
        }
        if (pressed[k.atk] && f.atkCd <= 0) {
          f.atkCd = 0.38; f.atkT = 0.18;
          tone(420, 240, 0.07, 'square', 0.03);
          var dx = (o.x - f.x) * f.face;
          if (dx > -10 && dx < ch.reach + 22 && Math.abs(o.y - f.y) < 80) hit(o, ch.dmg * (f.buffT > 0 ? 1.5 : 1), f.face, 320);
        }
        if (pressed[k.sp] && f.spCd <= 0) useSpecial(f, o);
      }
    }
    f.x += (f.vx + f.kb) * dt; f.kb *= Math.pow(0.02, dt);
    f.vy += GRAV * dt; f.y += f.vy * dt;
    if (f.y >= GROUND) { if (f.leaping) { f.leaping = false; leapLand(f, o); } f.y = GROUND; f.vy = 0; }
    f.x = clamp(f.x, 30, W - 30);
    f.trail = Math.max(f.hp, f.trail - 45 * dt);
  }
  function separate() {
    var a = F[0], b = F[1];
    if (a.dashT > 0 || b.dashT > 0 || Math.abs(a.y - b.y) > 70) return;
    var dx = b.x - a.x, min = 32;
    if (Math.abs(dx) < min) {
      var push = (min - Math.abs(dx)) / 2, s = dx >= 0 ? 1 : -1;
      a.x = clamp(a.x - s * push, 30, W - 30); b.x = clamp(b.x + s * push, 30, W - 30);
    }
  }
  function updateFx(dt) {
    var i;
    for (i = projs.length - 1; i >= 0; i--) {
      var q = projs[i], d = F[1 - q.owner];
      q.x += q.vx * dt;
      burst(1, q.x, q.y, q.col, 30, 20, q.r * 0.5, 0.25, 0);
      if (!q.done && d.hp > 0 && d.dashT <= 0 && d.invT <= 0 && Math.abs(q.x - d.x) < 20 + q.r * 0.6 && q.y > d.y - 98 && q.y < d.y + 4) {
        hit(d, q.dmg, (q.vx > 0 ? 1 : -1) * (q.pull ? -1 : 1), q.kb, q.slow);
        if (q.stun) d.stunT = q.stun;
        if (q.boom) { rings.push({ x: q.x, y: q.y, r: 8, max: 70, col: q.col }); burst(16, q.x, q.y, q.col, 360, 260, 4, 0.5); }
        if (q.pierce) q.done = true; else { projs.splice(i, 1); continue; }
      }
      if (q.x < -40 || q.x > W + 40) projs.splice(i, 1);
    }
    for (i = parts.length - 1; i >= 0; i--) {
      var p = parts[i]; p.life -= dt;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    }
    for (i = pops.length - 1; i >= 0; i--) { pops[i].t += dt; if (pops[i].t > 0.9) pops.splice(i, 1); }
    for (i = rings.length - 1; i >= 0; i--) { rings[i].r += 520 * dt; if (rings[i].r > rings[i].max) rings.splice(i, 1); }
    shake = Math.max(0, shake - 40 * dt);
  }

  /* ---------- frame step ---------- */
  function step(dt) {
    if (state === 'select') {
      [0, 1].forEach(function (p) {
        var k = P[p].k;
        if (!locked[p]) {
          if (pressed[k.left]) { sel[p] = (sel[p] + CHARS.length - 1) % CHARS.length; tone(500, 600, 0.04, 'square', 0.03); }
          if (pressed[k.right]) { sel[p] = (sel[p] + 1) % CHARS.length; tone(500, 600, 0.04, 'square', 0.03); }
        }
        if (pressed[k.atk]) { locked[p] = !locked[p]; tone(locked[p] ? 700 : 400, locked[p] ? 1000 : 300, 0.1, 'triangle', 0.05); }
      });
      refreshSelect(); drawPreviews();
      if (locked[0] && locked[1]) { lockT += dt; if (lockT > 0.8) { lockT = 0; startMatch(); } } else lockT = 0;
      return;
    }
    if (state === 'countdown') {
      cd -= dt;
      updateFighter(F[0], F[1], dt, false); updateFighter(F[1], F[0], dt, false);
      if (cd <= 0) { state = 'fight'; banner = { text: 'FIGHT!', sub: '', t: 0.8 }; tone(400, 800, 0.2, 'square', 0.06); }
    } else if (state === 'fight') {
      timer -= dt;
      updateFighter(F[0], F[1], dt, true); updateFighter(F[1], F[0], dt, true);
      separate();
      updateFx(dt);
      var a = F[0].hp <= 0, b = F[1].hp <= 0;
      if (a || b) endRound(a && b ? -1 : (a ? 1 : 0), 'K.O.');
      else if (timer <= 0) {
        var ra = F[0].hp / F[0].ch.hp, rb = F[1].hp / F[1].ch.hp;
        endRound(Math.abs(ra - rb) < 0.001 ? -1 : (ra > rb ? 0 : 1), 'TIME');
      }
      return;
    } else if (state === 'roundEnd') {
      endT -= dt;
      updateFighter(F[0], F[1], dt, false); updateFighter(F[1], F[0], dt, false);
      if (endT <= 0) {
        if (wins[0] >= 2 || wins[1] >= 2) endMatch();
        else { round++; startRound(); }
      }
    } else if (state === 'matchEnd') {
      updateFighter(F[0], F[1], dt, false); updateFighter(F[1], F[0], dt, false);
      if (pressed.Enter) startMatch();
      if (pressed.Escape) toSelect();
    }
    updateFx(dt);
    if (banner) { banner.t -= dt; if (banner.t <= 0) banner = null; }
  }

  /* ---------- fight drawing ---------- */
  function rr(x, y, w, h) { ctx.beginPath(); ctx.rect(x, y, w, h); }
  function drawHud() {
    ctx.textBaseline = 'middle';
    for (var i = 0; i < 2; i++) {
      var f = F[i], bw = 330, bx = i ? W - 20 - bw : 20, by = 18, left = i === 0;
      ctx.fillStyle = 'rgba(10,10,16,0.7)'; rr(bx - 3, by - 3, bw + 6, 26); ctx.fill();
      var tr = f.trail / f.ch.hp, hr = f.hp / f.ch.hp;
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      rr(left ? bx : bx + bw * (1 - tr), by, bw * tr, 20); ctx.fill();
      ctx.fillStyle = P[i].col;
      rr(left ? bx : bx + bw * (1 - hr), by, bw * hr, 20); ctx.fill();
      ctx.font = '14px "Russo One", sans-serif'; ctx.textAlign = left ? 'left' : 'right';
      ctx.fillStyle = '#fff';
      ctx.fillText(P[i].name + '  ' + f.ch.name, left ? bx : bx + bw, by + 38);
      var ready = f.spCd <= 0, sr = 1 - f.spCd / f.ch.sp.cd, sw = 150;
      var sx = left ? bx : bx + bw - sw;
      ctx.fillStyle = 'rgba(10,10,16,0.7)'; rr(sx, by + 50, sw, 8); ctx.fill();
      ctx.fillStyle = ready ? '#ffe14d' : '#8a8f9c';
      rr(left ? sx : sx + sw * (1 - sr), by + 50, sw * sr, 8); ctx.fill();
      ctx.font = '11px "Inter", sans-serif'; ctx.fillStyle = ready ? '#ffe14d' : '#c0c4cc';
      ctx.fillText(ready ? 'SPECIAL READY' : f.ch.sp.name, left ? sx + sw + 8 : sx - 8, by + 55);
      // round pips
      for (var r = 0; r < 2; r++) {
        ctx.beginPath(); ctx.arc(W / 2 + (i ? 1 : -1) * (24 + r * 16), 64, 5, 0, 7);
        ctx.fillStyle = wins[i] > r ? P[i].col : 'rgba(255,255,255,0.18)'; ctx.fill();
      }
    }
    ctx.textAlign = 'center'; ctx.font = '30px "Russo One", sans-serif'; ctx.fillStyle = '#fff';
    ctx.fillText(String(Math.max(0, Math.ceil(timer))), W / 2, 34);
  }
  function outlineText(text, x, y, size, col) {
    ctx.font = size + 'px "Russo One", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round'; ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(10,10,16,0.9)'; ctx.strokeText(text, x, y);
    ctx.fillStyle = col; ctx.fillText(text, x, y);
  }
  function draw() {
    ctx.setTransform(sc, 0, 0, sc, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var sx = 0, sy = 0;
    if (shake > 0) { sx = (Math.random() - 0.5) * shake; sy = (Math.random() - 0.5) * shake; }
    ctx.save(); ctx.translate(sx, sy);
    ctx.drawImage(bg, 0, 0);

    var i;
    for (i = 0; i < rings.length; i++) {
      var rg = rings[i];
      ctx.globalAlpha = clamp(1 - rg.r / rg.max, 0, 1);
      ctx.strokeStyle = rg.col; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.ellipse(rg.x, rg.y, rg.r, rg.r * 0.22, 0, 0, 7); ctx.stroke();
    }
    ctx.globalAlpha = 1;

    for (i = 0; i < 2; i++) {
      var f = F[i], air = f.y < GROUND - 2;
      var ht = GROUND - f.y;
      ctx.fillStyle = 'rgba(0,0,0,' + clamp(0.35 - ht / 500, 0.08, 0.35) + ')';
      ctx.beginPath(); ctx.ellipse(f.x, GROUND + 4, Math.max(12, 28 - ht * 0.05), 5, 0, 0, 7); ctx.fill();
      if (f.slowT > 0) { ctx.strokeStyle = 'rgba(150,220,255,0.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(f.x, GROUND + 4, 30, 6, 0, 0, 7); ctx.stroke(); }
      if (f.buffT > 0) { ctx.strokeStyle = 'rgba(255,90,90,0.9)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(f.x, GROUND + 4, 34, 7, 0, 0, 7); ctx.stroke(); }
    }
    for (i = 0; i < 2; i++) {
      var g2 = F[i];
      if (g2.invT > 0 && Math.floor(t * 20) % 2 === 0) continue;
      drawFighter(ctx, g2.ch, g2.x, g2.y, g2.face, {
        t: t, atk: g2.atkT > 0 ? 1 - g2.atkT / 0.18 : -1, hit: g2.hitT > 0,
        air: g2.y < GROUND - 2, moving: Math.abs(g2.vx) > 1, ko: g2.hp <= 0 ? g2.koT : 0
      });
      if (g2.hp > 0) {
        ctx.fillStyle = P[i].col;
        var my = g2.y - 130;
        ctx.beginPath(); ctx.moveTo(g2.x - 7, my - 8); ctx.lineTo(g2.x + 7, my - 8); ctx.lineTo(g2.x, my); ctx.fill();
        ctx.font = '11px "Russo One", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(P[i].name, g2.x, my - 16);
      }
    }
    for (i = 0; i < projs.length; i++) {
      var q = projs[i];
      ctx.fillStyle = q.col; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.arc(q.x, q.y, q.r * 1.7, 0, 7); ctx.fill();
      ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(q.x, q.y, q.r * 0.45, 0, 7); ctx.fill();
    }
    for (i = 0; i < parts.length; i++) {
      var pp = parts[i];
      ctx.globalAlpha = clamp(pp.life / pp.max, 0, 1); ctx.fillStyle = pp.col; ctx.fillRect(pp.x, pp.y, pp.s, pp.s);
    }
    ctx.globalAlpha = 1;
    for (i = 0; i < pops.length; i++) {
      var po = pops[i];
      ctx.globalAlpha = clamp(1 - po.t / 0.9, 0, 1);
      outlineText(po.text, po.x, po.y - po.t * 40, 20, po.col);
    }
    ctx.globalAlpha = 1;
    drawHud();

    if (state === 'countdown') outlineText(String(Math.max(1, Math.ceil(cd))), W / 2, 170, 90, '#ffffff');
    else if (state === 'countdown' || banner) {
      if (banner) {
        ctx.globalAlpha = clamp(banner.t * 3, 0, 1);
        outlineText(banner.text, W / 2, 160, 72, '#ffe14d');
        if (banner.sub) outlineText(banner.sub, W / 2, 220, 22, '#ffffff');
        ctx.globalAlpha = 1;
      }
    }
    if (state === 'countdown') outlineText('Round ' + round, W / 2, 240, 22, '#ffe14d');
    ctx.restore();
  }

  /* ---------- input ---------- */
  var BLOCK = { ArrowLeft: 1, ArrowRight: 1, ArrowUp: 1, ArrowDown: 1, Space: 1 };
  window.addEventListener('keydown', function (e) {
    if (BLOCK[e.code]) e.preventDefault();
    if (!keys[e.code]) { pressed[e.code] = true; audio(); }
    keys[e.code] = true;
  });
  window.addEventListener('keyup', function (e) { keys[e.code] = false; });
  window.addEventListener('blur', function () { keys = {}; });
  $('rematch').addEventListener('click', function () { startMatch(); });
  $('change').addEventListener('click', function () { toSelect(); });

  /* ---------- loop ---------- */
  function frame(now) {
    var dt = Math.min(0.033, (now - last) / 1000);
    last = now; t += dt;
    step(dt);
    if (state !== 'select') draw();
    pressed = {};
    requestAnimationFrame(frame);
  }
  refreshSelect();
  requestAnimationFrame(frame);
})();
