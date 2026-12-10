// World dot map: the atlas land points in plate carrée. They assemble when the map enters the
// viewport, move away from the pointer and report the coordinate under it. Santiago is marked.
(function () {
  var host = document.querySelector('[data-world]'); if (!host) return;
  var canvas = host.querySelector('canvas'), out = host.querySelector('.wc'), ctx = canvas.getContext('2d');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('no-motion');
  var LAT0 = 78, LAT1 = -58, HOME = [-70.66, -33.45];
  var W = 0, H = 0, dpr = 1, pts = [], mouse = null, visible = false, started = 0, raf = 0, sz = 2;
  var dms = function (v, p, n) { var a = Math.abs(v), d = Math.floor(a), m = Math.round((a - d) * 60); if (m === 60) { d++; m = 0; } return d + '°' + String(m).padStart(2, '0') + '′ ' + (v >= 0 ? p : n); };
  var px = function (lon) { return (lon + 180) / 360 * W; }, py = function (lat) { return (LAT0 - lat) / (LAT0 - LAT1) * H; };

  fetch(document.body.dataset.atlas).then(function (r) { return r.json(); }).then(function (atlas) {
    var seed = 7; var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    pts = atlas.dots.filter(function (d) { return d[1] <= LAT0 && d[1] >= LAT1; }).map(function (d) {
      var a = rnd() * 6.283, r = 40 + rnd() * 160;
      return { lon: d[0], lat: d[1], ox: Math.cos(a) * r, oy: Math.sin(a) * r, vx: 0, vy: 0, a: 0, delay: (d[0] + 180) / 360 * 900 + rnd() * 250, tw: rnd() };
    });
    resize(); addEventListener('resize', resize);
    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      if (visible && !started) started = performance.now();
      if (visible && !raf) raf = requestAnimationFrame(frame);
    }, { rootMargin: '0px 0px -8% 0px' }).observe(canvas);
  }).catch(function () { host.remove(); });

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); sz = W < 700 ? 1.3 : 2;
    if (reduce || !raf) draw(performance.now());
  }
  canvas.addEventListener('pointermove', function (e) {
    var r = canvas.getBoundingClientRect(); mouse = [e.clientX - r.left, e.clientY - r.top];
    var lon = mouse[0] / W * 360 - 180, lat = LAT0 - mouse[1] / H * (LAT0 - LAT1);
    if (out) out.textContent = 'Cursor ' + dms(lat, 'N', 'S') + ' · ' + dms(lon, 'E', 'O');
  });
  canvas.addEventListener('pointerleave', function () { mouse = null; if (out) out.textContent = 'Cursor —'; });

  function draw(now) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    var t = started ? now - started : 0, R = Math.max(70, W * .075), busy = false;
    var scan = reduce ? -999 : ((now / 9000) % 1.35 - .15) * W; // a slow west-to-east sweep
    ctx.fillStyle = '#bbc2ce';
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i], x = px(p.lon), y = py(p.lat);
      if (reduce) { p.ox = p.oy = 0; p.a = 1; }
      else if (t > p.delay) {
        var fx = -p.ox * .07, fy = -p.oy * .07;
        if (mouse) { var dx = x + p.ox - mouse[0], dy = y + p.oy - mouse[1], d = Math.hypot(dx, dy); if (d < R && d > .01) { var f = (1 - d / R) * 2.4; fx += dx / d * f; fy += dy / d * f; } }
        p.vx = (p.vx + fx) * .8; p.vy = (p.vy + fy) * .8; p.ox += p.vx; p.oy += p.vy;
        p.a += (1 - p.a) * .08;
        if (Math.abs(p.ox) + Math.abs(p.oy) > .05 || p.a < .99) busy = true;
      } else busy = true;
      if (p.a < .01) continue;
      var near = mouse ? Math.max(0, 1 - Math.hypot(x - mouse[0], y - mouse[1]) / (R * 1.6)) : 0;
      var sw = Math.max(0, 1 - Math.abs(x - scan) / 70);
      ctx.globalAlpha = Math.min(1, p.a * (.34 + .5 * near + .4 * sw));
      ctx.fillStyle = near > .35 ? '#d6de59' : '#bbc2ce';
      ctx.fillRect(x + p.ox - sz / 2, y + p.oy - sz / 2, sz, sz);
    }
    // Santiago
    var hx = px(HOME[0]), hy = py(HOME[1]), ha = reduce ? 1 : Math.min(1, Math.max(0, (t - 1100) / 600));
    if (ha > 0) {
      ctx.globalAlpha = ha; ctx.fillStyle = '#007afc'; ctx.fillRect(hx - 2.5, hy - 2.5, 5, 5);
      var pulse = reduce ? 0 : (now / 2200) % 1;
      ctx.strokeStyle = '#007afc'; ctx.lineWidth = 1; ctx.globalAlpha = ha * (reduce ? .8 : 1 - pulse);
      var s = reduce ? 7 : 5 + pulse * 14; ctx.strokeRect(hx - s, hy - s, s * 2, s * 2);
      ctx.globalAlpha = ha; ctx.fillStyle = '#ffffff'; ctx.font = '10px "JetBrains Mono",monospace'; ctx.textBaseline = 'middle'; ctx.textAlign = 'right';
      try { ctx.letterSpacing = '0.7px'; } catch (e) { }
      ctx.fillText('SANTIAGO', hx - 14, hy);
    }
    return busy;
  }
  function frame(now) { draw(now); raf = visible && !reduce ? requestAnimationFrame(frame) : 0; }
})();
