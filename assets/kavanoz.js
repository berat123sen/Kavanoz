/* Kavanoz çizimi ve içindeki ateşböceği. */
(() => {
  'use strict';
  const az = matchMedia('(prefers-reduced-motion: reduce)');
  let sayac = 0;
  const kacis = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

  function svg(o) {
    const n = 'k' + (++sayac);
    const govde = 'M82 78 H218 V92 C218 104 270 112 270 160 V372 C270 398 252 410 226 410 H74 C48 410 30 398 30 372 V160 C30 112 82 104 82 92 Z';
    const kapak = o.bos ? '' : `
      <g class="kapak">
        <path d="M80 40 C100 22 200 22 220 40 L240 98 Q229 112 216 100 Q204 116 189 102 Q175 118 160 103 Q145 119 130 103 Q115 118 101 102 Q89 115 78 100 Q68 110 60 97 Z" fill="url(#${n}p)"/>
        <path d="M80 40 C100 22 200 22 220 40 L226 56 C180 44 120 44 74 56 Z" fill="#fff" opacity=".14"/>
        <path d="M74 70 C120 82 180 82 226 70 M73 77 C120 89 180 89 227 77" fill="none" stroke="#e9c88f" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M196 82 C226 66 250 92 226 100 C204 106 190 88 204 80 C222 72 232 104 236 132 M200 84 C206 100 200 116 190 130" fill="none" stroke="#e9c88f" stroke-width="4" stroke-linecap="round"/>
      </g>`;
    const bosKapak = !o.bos ? '' : `
      <g transform="rotate(-7 150 60)">
        <path d="M78 42 C100 28 200 28 222 42 L232 74 Q218 86 202 75 Q188 88 170 77 Q154 90 136 78 Q120 90 103 77 Q86 86 68 73 Z" fill="url(#${n}p)"/>
        <path d="M76 58 C120 68 182 68 225 58" fill="none" stroke="#e9c88f" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g transform="rotate(2 150 300)"><rect x="82" y="270" width="136" height="60" rx="9" fill="#f8faf7"/><rect x="89" y="277" width="122" height="46" rx="5" fill="none" stroke="#2a529f" stroke-width="3"/><path d="M104 307 H196" stroke="#2a529f" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/></g>`;
    const yazi = o.bos ? '' : `
      <g transform="rotate(-2 150 338)">
        <rect x="76" y="306" width="148" height="62" rx="9" fill="#f8faf7"/>
        <rect x="83" y="313" width="134" height="48" rx="5" fill="none" stroke="#2a529f" stroke-width="2.5"/>
        <text class="yapistirma" x="150" y="347" text-anchor="middle" font-size="${o.ad.length > 9 ? 20 : 28}"${o.ad.length > 11 ? ' textLength="122" lengthAdjust="spacingAndGlyphs"' : ''}>${kacis(o.ad)}</text>
      </g>`;
    return `<svg viewBox="0 0 300 420" aria-hidden="true">
      <defs>
        <pattern id="${n}p" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
          <rect width="18" height="18" fill="#f4f1ea"/>
          <rect width="9" height="18" fill="${o.kapak || (o.bos ? '#d29410' : '#c32f3c')}" opacity=".62"/>
          <rect width="18" height="9" fill="${o.kapak || (o.bos ? '#d29410' : '#c32f3c')}" opacity=".62"/>
        </pattern>
        <linearGradient id="${n}c" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stop-color="#d6fff2" stop-opacity=".3"/><stop offset=".13" stop-color="#bfeee0" stop-opacity=".06"/>
          <stop offset=".7" stop-color="#bfeee0" stop-opacity=".04"/><stop offset=".92" stop-color="#bfeee0" stop-opacity=".2"/><stop offset="1" stop-color="#bfeee0" stop-opacity=".07"/>
        </linearGradient>
      </defs>
      <ellipse cx="150" cy="411" rx="130" ry="9" fill="#000" opacity=".32"/>
      <path d="${govde}" fill="url(#${n}c)" stroke="#d8f4ec" stroke-opacity=".85" stroke-width="3.5"/>
      <path d="M90 94 C88 118 40 124 40 164 V368 C40 390 54 401 76 401 H224 C246 401 260 390 260 368 V164 C260 124 212 118 210 94" fill="none" stroke="#d8f4ec" stroke-opacity=".22" stroke-width="5"/>
      <path d="M76 66 H224 M74 80 H226" stroke="#d8f4ec" stroke-opacity=".65" stroke-width="5" stroke-linecap="round"/>
      <path d="M50 178 C50 150 62 138 76 130 M48 196 V352" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="9" stroke-linecap="round"/>
      <path d="M252 172 V300 M252 322 V346" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="5" stroke-linecap="round"/>
      <path d="M52 388 C100 402 200 402 248 388" fill="none" stroke="#d8f4ec" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>
      ${yazi}${kapak}${bosKapak}
    </svg>`;
  }

  /* Ateşböceği: imleci takip eder; izi kendini kesince düğüm olur, içindeki gölgeler söner. */
  function bocek(kutu, cv, renk) {
    const c = cv.getContext('2d');
    let w = 0, h = 0, t = Math.random() * 100, son = 0, kare = 0, gorunur = true, hedef = null;
    const b = {x: 0, y: 0, yon: 0}, iz = [], golge = [], dugum = [];
    let av = null, aci = 0;
    const yeniGolge = () => ({x: w * (.15 + Math.random() * .7), y: h * (.14 + Math.random() * .36), f: Math.random() * 7, o: 0});
    function olc() {
      const d = Math.min(2, devicePixelRatio || 1);
      w = cv.clientWidth; h = cv.clientHeight;
      if (!w || !h) return;
      cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0);
      b.x = w / 2; b.y = h * .4; iz.length = 0; golge.length = 0;
      for (let i = 0; i < 5; i++) golge.push(yeniGolge());
      if (az.matches) durgun();
    }
    function parilti(x, y, yon) {
      const g = c.createRadialGradient(x, y, 0, x, y, w * .6);
      g.addColorStop(0, renk + '80'); g.addColorStop(.3, renk + '2b'); g.addColorStop(1, renk + '00');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      const u = Math.max(4.5, w * .028), cirp = az.matches ? .75 : .55 + .35 * Math.abs(Math.sin(t * 38));
      c.save(); c.translate(x, y); c.rotate(yon);
      c.fillStyle = 'rgba(223,246,238,.72)';
      [-1, 1].forEach(s => { c.beginPath(); c.ellipse(u * .15, s * u * 1.15 * cirp, u * 1.25, u * .52, s * -.65, 0, 7); c.fill(); });
      c.fillStyle = renk; c.shadowColor = renk; c.shadowBlur = u * 2.4;
      c.beginPath(); c.ellipse(-u * .85, 0, u * 1.05, u * .76, 0, 0, 7); c.fill(); c.shadowBlur = 0;
      c.fillStyle = '#2b1b0e';
      c.beginPath(); c.ellipse(u * .55, 0, u * .8, u * .55, 0, 0, 7); c.arc(u * 1.5, 0, u * .42, 0, 7); c.fill();
      c.strokeStyle = '#2b1b0e'; c.lineWidth = 1;
      [-1, 1].forEach(s => { c.beginPath(); c.moveTo(u * 1.7, s * u * .2); c.quadraticCurveTo(u * 2.3, s * u * .3, u * 2.5, s * u * .85); c.stroke(); });
      c.restore();
    }
    function golgeCiz(x, y, r) {
      c.fillStyle = '#04100f'; c.beginPath(); c.arc(x, y, r * 1.5, 0, 7); c.fill();
      c.fillStyle = '#ff7b93'; c.beginPath(); c.arc(x - r * .5, y - r * .2, r * .26, 0, 7); c.arc(x + r * .5, y - r * .2, r * .26, 0, 7); c.fill();
    }
    function durgun() {
      c.clearRect(0, 0, w, h);
      const x = w * .5, y = h * .36, rx = w * .27, ry = h * .17;
      c.fillStyle = renk + '40'; c.strokeStyle = renk; c.lineWidth = 3.5; c.lineCap = 'round';
      c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x + rx * .72, y + ry * .7); c.quadraticCurveTo(x + rx * 1.05, y + ry * 1.05, x + rx * .95, y + ry * 1.5); c.stroke();
      c.beginPath(); c.moveTo(x - rx * .1, y + ry * 1.5); c.quadraticCurveTo(x + rx * .5, y + ry * 1.2, x + rx * .72, y + ry * .7); c.stroke();
      golgeCiz(x - rx * .3, y - ry * .15, w * .02); golgeCiz(x + rx * .25, y + ry * .2, w * .018);
      golgeCiz(w * .2, h * .64, w * .023); golgeCiz(w * .82, h * .12, w * .023);
      parilti(x + rx * .95, y + ry * 1.5, 1.4);
    }
    const kesisim = (p, q, r, s) => {
      const y = (a, b2, c2) => (b2.x - a.x) * (c2.y - a.y) - (b2.y - a.y) * (c2.x - a.x);
      return y(p, q, r) * y(p, q, s) < 0 && y(r, s, p) * y(r, s, q) < 0;
    };
    const icinde = (p, cokgen) => cokgen.reduce((ic, a, i) => {
      const z = cokgen[(i + 1) % cokgen.length];
      return (a.y > p.y) !== (z.y > p.y) && p.x < (z.x - a.x) * (p.y - a.y) / (z.y - a.y) + a.x ? !ic : ic;
    }, false);
    function adim(simdi) {
      kare = 0;
      if (!gorunur || az.matches) return;
      const dt = Math.min(.05, (simdi - son) / 1000 || .016); son = simdi; t += dt;
      /* Kendi haline kalınca bir gölge seçer, çevresinde halka çizip düğümü kapatır. */
      if (!av || av.o > 0 || golge.indexOf(av) < 0) av = golge.find(g => g.o <= 0) || null;
      const mx = av ? Math.max(w * .3, Math.min(w * .7, av.x)) : w * .5, my = av ? Math.max(h * .2, Math.min(h * .44, av.y)) : h * .35;
      aci += dt * 4.6;
      const kay = w * .09 * Math.sin(t * 2.3);
      const hx = hedef ? hedef.x : mx + kay + w * .19 * Math.cos(aci);
      const hy = hedef ? hedef.y : my + w * .2 * Math.sin(aci);
      const k = 1 - Math.exp(-dt * (hedef ? 11 : 7));
      const ox = b.x, oy = b.y;
      b.x += (hx - b.x) * k; b.y += (hy - b.y) * k;
      if (Math.hypot(b.x - ox, b.y - oy) > .3) b.yon = Math.atan2(b.y - oy, b.x - ox);
      const onceki = iz[iz.length - 1];
      if (!onceki || Math.hypot(b.x - onceki.x, b.y - onceki.y) > 3) {
        iz.push({x: b.x, y: b.y});
        if (iz.length > 90) iz.shift();
        const u = iz.length - 1;
        for (let i = 0; i < u - 6; i++) {
          if (kesisim(iz[i], iz[i + 1], iz[u - 1], iz[u])) {
            const halka = iz.slice(i + 1);
            dugum.push({p: halka, o: 1});
            golge.forEach(g => { if (g.o <= 0 && icinde(g, halka)) g.o = 1; });
            iz.splice(0, u);
            break;
          }
        }
      }
      c.clearRect(0, 0, w, h);
      for (let i = dugum.length - 1; i >= 0; i--) {
        const d = dugum[i]; d.o -= dt * 1.8;
        if (d.o <= 0) { dugum.splice(i, 1); continue; }
        c.globalAlpha = d.o * .45; c.fillStyle = renk; c.beginPath();
        d.p.forEach((p, j) => j ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.fill(); c.globalAlpha = 1;
      }
      c.strokeStyle = renk; c.lineCap = 'round';
      for (let i = 1; i < iz.length; i++) {
        c.globalAlpha = Math.min(1, .15 + 1.2 * i / iz.length); c.lineWidth = 1.2 + 3.4 * i / iz.length;
        c.beginPath(); c.moveTo(iz[i - 1].x, iz[i - 1].y); c.lineTo(iz[i].x, iz[i].y); c.stroke();
      }
      c.globalAlpha = 1;
      golge.forEach((g, i) => {
        if (g.o > 0) { g.o += dt * 1.6; if (g.o > 3.2) golge[i] = yeniGolge(); if (g.o > 2) return; }
        const x = g.x + Math.sin(t * .8 + g.f) * 9, y = g.y + Math.cos(t * .6 + g.f) * 7;
        const s = g.o > 0 ? Math.max(0, 2 - g.o) : 1, r = w * .023 * s;
        if (r <= 0) return;
        golgeCiz(x, y, r);
      });
      parilti(b.x, b.y, b.yon);
      iste();
    }
    function iste() { if (!kare && gorunur && !az.matches) kare = requestAnimationFrame(adim); }
    const nokta = e => {
      const r = cv.getBoundingClientRect();
      hedef = {x: Math.max(8, Math.min(r.width - 8, e.clientX - r.left)), y: Math.max(8, Math.min(r.height - 8, e.clientY - r.top))};
    };
    cv.addEventListener('pointermove', nokta);
    cv.addEventListener('pointerdown', nokta);
    ['pointerleave', 'pointercancel'].forEach(a => cv.addEventListener(a, () => hedef = null));
    new ResizeObserver(olc).observe(cv);
    new IntersectionObserver(g => { gorunur = g[0].isIntersecting; son = performance.now(); iste(); }).observe(kutu);
    az.addEventListener('change', () => { olc(); iste(); });
    olc(); iste();
  }

  /* Kement dışındaki oyunların kavanozunda sakin, oyuna özel bir hareket durur. */
  function hareket(kutu, cv, renk, tur) {
    const c = cv.getContext('2d');
    let w = 0, h = 0, t = Math.random() * 50, son = 0, kare = 0, gorunur = true, o = [];
    function kur() {
      const d = Math.min(2, devicePixelRatio || 1);
      w = cv.clientWidth; h = cv.clientHeight; if (!w || !h) return;
      cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0);
      o = Array.from({length: tur === 'yildiz' ? 26 : tur === 'kabarcik' ? 13 : 3}, (_, i) => ({a: Math.random(), b: Math.random(), f: Math.random() * 6.3, r: .4 + Math.random() * .6, i}));
      ciz(0);
    }
    function ciz(dt) {
      c.clearRect(0, 0, w, h);
      const g = c.createRadialGradient(w / 2, h * .55, 0, w / 2, h * .55, w * .75);
      g.addColorStop(0, renk + '38'); g.addColorStop(1, renk + '00'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      if (tur === 'isik') o.forEach(p => {
        const x = w / 2 + Math.cos(t * (.5 + p.i * .23) + p.f) * w * (.2 + p.i * .07), y = h * .45 + Math.sin(t * (.7 + p.i * .19) + p.f) * h * (.18 + p.i * .03);
        const k = c.createRadialGradient(x, y, 0, x, y, w * .2); k.addColorStop(0, '#fff6c8'); k.addColorStop(.18, renk); k.addColorStop(1, renk + '00');
        c.fillStyle = k; c.beginPath(); c.arc(x, y, w * .2, 0, 7); c.fill();
      });
      if (tur === 'kabarcik') o.forEach(p => {
        const y = h * (1.05 - ((p.a + t * .05 * (.6 + p.r)) % 1.1)), x = w * (.12 + p.b * .76) + Math.sin(t * 1.3 + p.f) * w * .04, r = w * (.02 + p.r * .035);
        c.strokeStyle = 'rgba(226,250,244,.75)'; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
        c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(x - r * .35, y - r * .35, r * .22, 0, 7); c.fill();
      });
      if (tur === 'yildiz') o.forEach(p => {
        const x = w * (.08 + p.a * .84), y = h * (.06 + p.b * .8), s = .5 + .5 * Math.sin(t * (1 + p.r * 1.4) + p.f), r = w * (.008 + p.r * .014) * (.5 + s);
        c.fillStyle = 'rgba(255,248,214,' + (.35 + s * .6) + ')'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
        if (p.r > .8) { c.strokeStyle = 'rgba(255,248,214,' + s * .6 + ')'; c.lineWidth = 1; c.beginPath(); c.moveTo(x - r * 3, y); c.lineTo(x + r * 3, y); c.moveTo(x, y - r * 3); c.lineTo(x, y + r * 3); c.stroke(); }
      });
    }
    function adim(simdi) {
      kare = 0; if (!gorunur || az.matches) return;
      const dt = Math.min(.05, (simdi - son) / 1000 || .016); son = simdi; t += dt; ciz(dt); iste();
    }
    function iste() { if (!kare && gorunur && !az.matches) kare = requestAnimationFrame(adim); }
    new ResizeObserver(kur).observe(cv);
    new IntersectionObserver(g => { gorunur = g[0].isIntersecting; son = performance.now(); iste(); }).observe(kutu);
    az.addEventListener('change', () => { kur(); iste(); });
    kur(); iste();
  }

  function kavanoz(oyun) {
    const el = document.createElement('div');
    el.className = 'kavanoz' + (oyun ? '' : ' bos');
    let ic = '';
    if (oyun && !oyun.resim) ic = '<canvas aria-hidden="true"></canvas>';
    if (oyun && oyun.resim) ic = '<div class="pencere"><img alt="" decoding="async"></div>';
    el.innerHTML = ic + svg(oyun || {bos: true});
    if (oyun && oyun.resim) { const im = el.querySelector('img'); if (oyun.resim.startsWith('data:image/jpeg;base64,')) im.src = oyun.resim; }
    else if (oyun) queueMicrotask(() => {
      const cv = el.querySelector('canvas'), renk = oyun.isik || '#ffe066';
      if (oyun.motif && oyun.motif !== 'bocek') hareket(el, cv, renk, oyun.motif); else bocek(el, cv, renk);
    });
    return el;
  }
  window.Kavanoz = {kavanoz, kacis, az};
})();
