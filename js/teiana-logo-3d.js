/* Teiana Photo — interactive 3D logo. Finds every .t3d element and brings it to life.
   Entrance: the shutter appears and starts moving, the name and "photo" fade in, then the birds fly out
   of the gap in the shutter one by one and keep a slow, soft float.
   After that: desktop tilts slowly toward the mouse; touch/idle sways gently.
   Reduced motion: no animation, the logo just shows.
   Per layer (inline style): --in = seconds before it appears; birds: --fx/--fy = start offset (the gap in
   the shutter), --float = float phase. */
(function () {
  const MAX_Y = 14, MAX_X = 8;      // max tilt in degrees
  const EASE = 0.03;                // how fast the tilt catches up (lower = slower, smoother)
  const FADE = 1.6, FLY = 2.4;      // seconds: fade-in length, bird flight length
  const DEPTH = 4.0;                // seconds: camera circle travelling forward from the depth
  const SPIN = 4.0;                 // seconds: camera circle turning into place (ends before the birds leave the gap)
  const FLOAT_PERIOD = 11, FLOAT_AMP = 1.1;   // bird float: seconds per cycle, height in % of logo
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const params = new URLSearchParams(location.search);
  const seek = params.get('t');     // ?t=<ms> freezes the animation at that moment (for previews)

  const clamp01 = v => Math.max(0, Math.min(1, v));
  const easeOut = p => 1 - Math.pow(1 - p, 3);                 // gentle landing
  const smooth = p => p * p * (3 - 2 * p);                     // soft fade
  const num = (el, name, dflt) => { const v = parseFloat(getComputedStyle(el).getPropertyValue(name)); return isNaN(v) ? dflt : v; };

  document.querySelectorAll('.t3d').forEach(function (root) {
    const stage = root.querySelector('.t3d-stage');
    if (reduce) return;
    const layers = Array.from(root.querySelectorAll('.t3d-layer')).map(function (el) {
      return { el: el, bird: el.classList.contains('bird'), rise: el.classList.contains('rise'),
               at: num(el, '--in', 0), fx: num(el, '--fx', 0), fy: num(el, '--fy', 0), ph: num(el, '--float', 0),
               z: num(el, '--z', 0), zin: num(el, '--zin', 1),     // --zin: starts this many times deeper, then settles
               spin: num(el, '--spin', 0) };                         // --spin: starting turn in degrees, unwinds to 0
    });
    layers.forEach(function (l) { l.el.style.opacity = 0; });   // hidden until their moment

    let tx = 0, ty = 0, x = 0, y = 0, lastMove = -1e9, start = null;
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      const r = root.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width * 0.8)));
      ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height * 1.2)));
      lastMove = performance.now();
    }, { passive: true });

    function draw(now) {
      if (start === null) start = now;
      const e = seek !== null ? parseFloat(seek) / 1000 : (now - start) / 1000;   // seconds since start

      layers.forEach(function (l) {
        const t = e - l.at;
        l.el.style.opacity = smooth(clamp01(t / FADE)).toFixed(3);
        if (l.zin !== 1) {   // camera circle: comes from deep in the background and settles into place
          const p = easeOut(clamp01(t / DEPTH));
          l.el.style.setProperty('--z', (l.z * (1 + (l.zin - 1) * (1 - p))).toFixed(3));
        }
        if (l.spin) {        // ...while turning slowly around its own centre (--ox/--oy), landing exactly in place
          const p = smooth(clamp01(t / SPIN));               // soft start, soft stop — no sudden whirl
          l.el.style.rotate = (l.spin * (1 - p)).toFixed(3) + 'deg';
        }
        if (l.bird) {
          const p = easeOut(clamp01(t / FLY));
          const fl = Math.sin(((e + l.ph) / FLOAT_PERIOD) * 2 * Math.PI) * FLOAT_AMP * p;   // float grows in as it lands
          l.el.style.translate = (l.fx * (1 - p)).toFixed(3) + '% ' + (l.fy * (1 - p) - fl).toFixed(3) + '%';
          l.el.style.scale = (0.3 + 0.7 * p).toFixed(4);
        } else if (l.rise) {
          l.el.style.translate = '0 ' + (2 * (1 - easeOut(clamp01(t / FADE)))).toFixed(3) + '%';
        }
      });

      const ms = seek !== null ? e * 1000 : now;
      if (seek !== null || ms - lastMove > 3000) {     // idle: slow figure-of-eight sway
        tx = Math.sin(ms / 5200) * 0.5; ty = Math.sin(ms / 4300) * 0.3;
      }
      if (seek !== null) { x = tx; y = ty; } else { x += (tx - x) * EASE; y += (ty - y) * EASE; }
      stage.style.transform = 'rotateX(' + (-y * MAX_X).toFixed(3) + 'deg) rotateY(' + (x * MAX_Y).toFixed(3) + 'deg)';
      if (seek === null) requestAnimationFrame(draw);
    }
    // Start the entrance only when the logo scrolls into view (it sits lower on the page)
    if (seek === null && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { io.disconnect(); requestAnimationFrame(draw); }
      }, { threshold: 0.35 });
      io.observe(root);
    } else {
      requestAnimationFrame(draw);
    }
  });
})();
