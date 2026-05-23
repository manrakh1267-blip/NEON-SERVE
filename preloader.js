/*!
 * NeonServe Preloader v2.1
 * Lines draw in straight → morph into the NS logo curves → fade out
 * Shows once per browser session (sessionStorage gate).
 */
(function () {
  'use strict';
  if (typeof requestAnimationFrame === 'undefined') return;

  // Only show once per session
  try {
    if (sessionStorage.getItem('ns-pl-done')) return;
    sessionStorage.setItem('ns-pl-done', '1');
  } catch (_) {}

  /* ══════════════════════════════════════════════════════════
     PATH DATA  (100 × 100 SVG viewBox)

     Traced from the actual logo image:
     - 3 parallel diagonal elements (bottom-left → top-right)
     - 1 crossing element (top-left → bottom-right, the "S" hook)
     - Dot bottom-left: (19, 64)
     - Dot top-right:   (75, 36)

     Each path = 2 cubic-Bézier segments so lerp stays clean.
     STRAIGHT: collinear control pts → plain diagonal.
     CURVED:   offset ctrl pts → matches the logo's S-wave shape.
  ══════════════════════════════════════════════════════════ */

  // ── Top-right diagonal group (3 parallel) ──────────────────
  //    These run SW → NE, slightly curved inward
  var STRAIGHT = [
    // line A: main upper-right stroke (has dot at right end)
    'M 30,62 C 44,53 57,44 70,35 C 72,34 74,35 75,36',
    // line B: mid stroke (shorter, parallel)
    'M 22,68 C 36,59 50,50 64,41 C 66,40 68,40 69,41',
    // line C: lower-left stroke (has dot at left end)
    'M 19,74 C 21,73 22,72 24,70 C 37,61 51,52 65,43',
    // line D: top crossing hook (top-left → bottom-right)
    'M 31,38 C 42,44 54,51 65,58 C 68,60 71,63 72,67',
  ];

  var CURVED = [
    // line A: curves toward top-right dot
    'M 30,62 C 43,56 55,47 67,38 C 71,35 74,34 75,36',
    // line B: gentle S
    'M 22,68 C 35,62 47,53 59,45 C 63,42 67,40 69,41',
    // line C: dot at left, curves right and up
    'M 19,74 C 20,74 22,73 24,71 C 37,64 51,55 65,47',
    // line D: the crossing hook — curves DOWN then hooks
    'M 31,38 C 40,47 50,55 60,61 C 64,64 69,66 72,67',
  ];

  var DOTS = [
    { cx: 19,  cy: 74, r: 4.2 },   // bottom-left dot
    { cx: 75,  cy: 36, r: 4.2 },   // top-right  dot
  ];

  /* ── Palette & namespace ──────────────────────────────── */
  var GREEN = '#39ff14';
  var BG    = '#050810';
  var NS    = 'http://www.w3.org/2000/svg';

  function mkSVG(tag, attrs) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  /* ══════════════════════════════════════════════════════════
     BUILD OVERLAY DOM
  ══════════════════════════════════════════════════════════ */
  var ov = document.createElement('div');
  ov.id  = 'ns-preloader';
  ov.style.cssText =
    'position:fixed;inset:0;z-index:99999;background:' + BG + ';' +
    'display:flex;flex-direction:column;align-items:center;' +
    'justify-content:center;gap:26px;pointer-events:all;';

  var svg = mkSVG('svg', {
    viewBox: '0 0 100 100', width: '200', height: '200', overflow: 'visible',
  });

  /* Neon glow filters */
  svg.innerHTML =
    '<defs>' +
      '<filter id="nsglow" x="-70%" y="-70%" width="240%" height="240%">' +
        '<feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="b"/>' +
        '<feColorMatrix in="b" type="matrix" ' +
          'values="0 0 0 0 0.22  0 0 0 0 1  0 0 0 0 0.08  0 0 0 1.5 0" result="gb"/>' +
        '<feMerge><feMergeNode in="gb"/><feMergeNode in="SourceGraphic"/></feMerge>' +
      '</filter>' +
      '<filter id="nsglowdot" x="-100%" y="-100%" width="300%" height="300%">' +
        '<feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b"/>' +
        '<feColorMatrix in="b" type="matrix" ' +
          'values="0 0 0 0 0.22  0 0 0 0 1  0 0 0 0 0.08  0 0 0 1.2 0" result="gb"/>' +
        '<feMerge><feMergeNode in="gb"/><feMergeNode in="SourceGraphic"/></feMerge>' +
      '</filter>' +
    '</defs>';

  /* ── Ring ──────────────────────────────────────────────── */
  var CIRC = 2 * Math.PI * 44;
  var ring = mkSVG('circle', {
    cx: 50, cy: 50, r: 44, fill: 'none',
    stroke: GREEN, 'stroke-width': 3,
    'stroke-linecap': 'round',
    'stroke-dasharray': CIRC,
    'stroke-dashoffset': CIRC,
    filter: 'url(#nsglow)',
  });
  ring.style.cssText = 'transform-origin:50px 50px;transform:rotate(-90deg);';
  svg.appendChild(ring);

  /* ── Wave paths ───────────────────────────────────────── */
  var strokeWidths = [3.8, 3.2, 3.2, 3.4];
  var waveEls = STRAIGHT.map(function (d, i) {
    var p = mkSVG('path', {
      d: d, fill: 'none', stroke: GREEN,
      'stroke-width': strokeWidths[i],
      'stroke-linecap': 'round', 'stroke-linejoin': 'round',
      filter: 'url(#nsglow)',
    });
    svg.appendChild(p);
    var len = p.getTotalLength ? p.getTotalLength() : 72;
    p.setAttribute('stroke-dasharray', len);
    p.setAttribute('stroke-dashoffset', len);
    return { el: p, len: len };
  });

  /* ── Dots ─────────────────────────────────────────────── */
  var dotEls = DOTS.map(function (d) {
    var c = mkSVG('circle', {
      cx: d.cx, cy: d.cy, r: 0,
      fill: GREEN, filter: 'url(#nsglowdot)',
    });
    svg.appendChild(c);
    return { el: c, maxR: d.r };
  });

  ov.appendChild(svg);

  /* ── Brand label ─────────────────────────────────────── */
  var label = document.createElement('p');
  label.textContent = 'NEONSERVE';
  label.style.cssText =
    'margin:0;padding:0;' +
    'font-family:Inter,system-ui,sans-serif;' +
    'font-size:0.9rem;font-weight:800;' +
    'letter-spacing:0.42em;text-indent:0.42em;' +
    'color:' + GREEN + ';opacity:0;' +
    'text-shadow:0 0 18px rgba(57,255,20,.7);';
  ov.appendChild(label);

  document.body.insertBefore(ov, document.body.firstChild);

  /* ══════════════════════════════════════════════════════════
     ANIMATION HELPERS
  ══════════════════════════════════════════════════════════ */
  function lerp(a, b, t) { return a + (b - a) * t; }

  function interpPath(src, dst, t) {
    var sn = src.match(/-?\d+\.?\d*/g).map(Number);
    var dn = dst.match(/-?\d+\.?\d*/g).map(Number);
    var i = 0;
    return src.replace(/-?\d+\.?\d*/g, function () {
      var v = lerp(sn[i], dn[i], t);
      i++;
      return (Math.round(v * 10) / 10).toString();
    });
  }

  function clamp(t) { return t < 0 ? 0 : t > 1 ? 1 : t; }

  function easeInOut(t) {
    t = clamp(t);
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  }
  function easeOut3(t) { t = clamp(t); return 1 - Math.pow(1 - t, 3); }
  function spring(t) {
    t = clamp(t);
    if (t === 0 || t === 1) return t;
    return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI / 3)) + 1;
  }

  /* ══════════════════════════════════════════════════════════
     ANIMATION TIMELINE (ms)
     ─────────────────────────────────────────────────────────
       0  – 700   Ring draws clockwise from 12-o'clock
     350  – 900   Lines A–D appear as straight (staggered 70ms)
     950  – 1650  Lines morph straight → logo curves
    1300  – 1650  Dots spring in (staggered 120ms)
    1600  – 1950  "NEONSERVE" label fades in
    2100  – 2800  Overlay fades out
    2850           Element removed
  ══════════════════════════════════════════════════════════ */
  var t0 = performance.now();

  function frame(now) {
    var e = now - t0;

    /* Ring */
    ring.setAttribute('stroke-dashoffset',
      CIRC * (1 - easeInOut(clamp(e / 700))));

    /* Lines draw in (straight) */
    waveEls.forEach(function (w, i) {
      var t = easeInOut(clamp((e - (350 + i * 70)) / 330));
      w.el.setAttribute('stroke-dashoffset', w.len * (1 - t));
    });

    /* Lines morph → logo curves */
    if (e > 950) {
      var mt = easeInOut(clamp((e - 950) / 700));
      waveEls.forEach(function (w, i) {
        w.el.setAttribute('d', interpPath(STRAIGHT[i], CURVED[i], mt));
        w.el.setAttribute('stroke-dashoffset', 0);
      });
    }

    /* Dots spring in */
    dotEls.forEach(function (d, i) {
      var t = spring(clamp((e - (1300 + i * 120)) / 360));
      d.el.setAttribute('r', d.maxR * Math.min(t, 1));
    });

    /* Label fade in */
    if (e > 1600) {
      label.style.opacity = easeOut3(clamp((e - 1600) / 350)).toString();
    }

    /* Fade out overlay */
    if (e > 2100) {
      ov.style.opacity = (1 - easeOut3(clamp((e - 2100) / 700))).toString();
    }

    /* Loop or finish */
    if (e < 2850) {
      requestAnimationFrame(frame);
    } else {
      if (ov.parentNode) ov.parentNode.removeChild(ov);
    }
  }

  requestAnimationFrame(frame);
})();
