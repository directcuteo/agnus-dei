// Animații: ninsoare discretă + apariția elementelor la încărcare / scroll
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Reveal ---- */
  var items = [].slice.call(document.querySelectorAll('.reveal'));
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    items.forEach(function (el) { io.observe(el); });
    // Plasă de siguranță: dacă observerul nu pornește, arătăm totul oricum.
    setTimeout(function () {
      items.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight) el.classList.add('in');
      });
    }, 1200);
  }

  /* ---- Snow ---- */
  var canvas = document.getElementById('snow');
  if (!canvas || reduce) return;
  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W, H, flakes = [];

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var target = Math.round(Math.min(110, W * H / 9000));
    while (flakes.length < target) flakes.push(make(true));
    flakes.length = target;
  }
  function make(anywhere) {
    var r = Math.random() * 2.2 + 0.6;
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : -10,
      r: r,
      vy: r * 0.35 + 0.25,
      vx: Math.random() * 0.4 - 0.2,
      phase: Math.random() * Math.PI * 2,
      a: Math.random() * 0.5 + 0.35
    };
  }

  var last = performance.now(), running = true;
  function tick(now) {
    if (!running) return;
    var dt = Math.min((now - last) / 16.67, 3); last = now;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.phase += 0.012 * dt;
      f.y += f.vy * dt;
      f.x += (f.vx + Math.sin(f.phase) * 0.3) * dt;
      if (f.y > H + 10 || f.x < -10 || f.x > W + 10) { flakes[i] = make(false); continue; }
      ctx.beginPath();
      ctx.fillStyle = 'rgba(255,250,240,' + f.a + ')';
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange', function () {
    running = !document.hidden;
    if (running) { last = performance.now(); requestAnimationFrame(tick); }
  });
  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(tick);
})();
