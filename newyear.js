/* ================================================================
   НОВОРІЧНА ОБНОВКА U.Voice: сніг (+ сніжинки від дотику), гірлянда
   під шапкою і банер з ялинкою на головній.
   Сама вимкнеться після дати UNTIL. Щоб прибрати раніше — видали
   рядок <script src="newyear.js..."> в index.html (або цей файл).
   ================================================================ */
(function () {
  var UNTIL = new Date(2027, 0, 14, 23, 59, 59);   // до Старого Нового року включно
  if (new Date() > UNTIL) return;

  var TEXT = {
    uk: { hand: 'Команда U.Voice вітає молодь України', h: 'З Новим 2027 роком!',
          p: 'Рік нових голосів, сміливих ідей та спільних змін.', close: 'Закрити привітання' },
    en: { hand: 'The U.Voice team greets the youth of Ukraine', h: 'Happy New Year 2027!',
          p: 'A year of new voices, bold ideas and shared change.', close: 'Close greeting' }
  };
  var COLORS = ['#253EC9', '#D4A514', '#BC9BE1', '#C4845C', '#7959A8', '#f3d35a'];
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- стилі ---------- */
  var css = document.createElement('style');
  css.textContent =
    '.nyg{position:absolute;left:0;right:0;bottom:-17px;height:30px;pointer-events:none;z-index:2;overflow:visible}' +
    '.nyg svg{display:block;width:100%;height:30px;overflow:visible}' +
    '.nyg .b{transform-box:fill-box;transform-origin:center;animation:nytw 2.6s ease-in-out infinite}' +
    '@keyframes nytw{0%,100%{opacity:1}50%{opacity:.35}}' +
    '.nysnow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:25}' +
    '.nyb{position:relative;display:grid;grid-template-columns:minmax(0,230px) minmax(0,1fr);gap:26px;align-items:center;margin:48px 0 0;padding:14px 56px 14px 18px;border-radius:26px;' +
      'background:linear-gradient(light-dark(#fffdf1,#211c44),light-dark(#fffdf1,#211c44)) padding-box,linear-gradient(120deg,#D4A514,#BC9BE1,#253EC9) border-box;border:2px solid transparent;box-shadow:0 18px 40px light-dark(rgba(121,89,168,.16),rgba(0,0,0,.35));overflow:hidden}' +
    '.nyb img{width:100%;height:auto;display:block}' +
    '.nyb h2{margin:2px 0 6px;font-size:clamp(26px,3.8vw,48px);line-height:1.08;color:light-dark(#253EC9,#cfd8ff)}' +
    '.nyb p{margin:0;color:var(--mute);font-size:18px}' +
    '.nyb .hand{margin-bottom:2px;font-size:1.45em}' +
    '.nyx{position:absolute;top:10px;right:10px;width:36px;height:36px;border-radius:50%;border:1px solid var(--line);background:transparent;color:var(--mute);font-size:20px;line-height:1;cursor:pointer}' +
    '@media(max-width:600px){.nyb{grid-template-columns:110px minmax(0,1fr);gap:12px;padding:12px 44px 12px 10px;margin-top:38px}.nyb h2{font-size:24px}.nyb p{font-size:14.5px}.nyb .hand{font-size:1.2em}.nyx{top:6px;right:6px;width:32px;height:32px}}';
  document.head.appendChild(css);

  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'uk'; }

  /* ---------- банер з ялинкою ---------- */
  var home = document.getElementById('v-home');
  var dismissed = false;
  try { dismissed = localStorage.getItem('ny2027') === 'off'; } catch (e) {}
  if (home && !dismissed) {
    var w = document.createElement('div'); w.className = 'wrap';
    w.innerHTML = '<div class="nyb" role="note"><img src="img/ny-tree.png" alt="">' +
      '<div><span class="hand" data-ny="hand"></span><h2 data-ny="h"></h2><p data-ny="p"></p></div>' +
      '<button class="nyx" type="button">×</button></div>';
    home.insertBefore(w, home.firstChild);
    w.querySelector('.nyx').addEventListener('click', function () {
      w.remove(); try { localStorage.setItem('ny2027', 'off'); } catch (e) {}
    });
  }
  function fill() {
    var t = TEXT[lang()];
    document.querySelectorAll('[data-ny]').forEach(function (el) { el.textContent = t[el.getAttribute('data-ny')]; });
    var x = document.querySelector('.nyx'); if (x) x.setAttribute('aria-label', t.close);
  }
  fill();
  new MutationObserver(fill).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  /* ---------- гірлянда під шапкою ---------- */
  var top = document.getElementById('top');
  if (top) {
    var g = document.createElement('div'); g.className = 'nyg'; g.setAttribute('aria-hidden', 'true');
    top.appendChild(g);
    var drawG = function () {
      var W = top.clientWidth, span = W < 600 ? 110 : 150, n = Math.max(2, Math.round(W / span)), s = W / n;
      var d = 'M0 2', bulbs = '';
      for (var i = 0; i < n; i++) {
        var x0 = i * s, x1 = x0 + s;
        d += ' Q' + (x0 + s / 2) + ' 22 ' + x1 + ' 2';
        for (var k = 1; k <= 4; k++) {
          var u = k / 5, x = x0 + s * u, y = 2 + 40 * u * (1 - u);    // точка на кривій
          var c = COLORS[(i * 4 + k) % COLORS.length], dl = ((i * 7 + k * 3) % 10) / 10 * 2.6;
          bulbs += '<g class="b" style="animation-delay:' + dl + 's' + (reduce ? ';animation:none' : '') + '">' +
            '<rect x="' + (x - 2) + '" y="' + (y - 1) + '" width="4" height="4" rx="1" fill="#8a84b0"/>' +
            '<ellipse cx="' + x + '" cy="' + (y + 6.5) + '" rx="4" ry="5.6" fill="' + c + '"/>' +
            '<ellipse cx="' + (x - 1.3) + '" cy="' + (y + 5) + '" rx="1.2" ry="1.8" fill="#fff" opacity=".7"/></g>';
        }
      }
      g.innerHTML = '<svg viewBox="0 0 ' + W + ' 30" preserveAspectRatio="none"><defs><filter id="nyglow"><feGaussianBlur stdDeviation="1.6"/></filter></defs>' +
        '<path d="' + d + '" fill="none" stroke="#6b6596" stroke-width="1.3"/>' + bulbs + '</svg>';
    };
    drawG(); addEventListener('resize', drawG);
  }

  /* ---------- сніг і сніжинки від дотику ---------- */
  if (reduce) return;
  var cv = document.createElement('canvas'); cv.className = 'nysnow'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  var cx = cv.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2), W = 0, H = 0;
  function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  size(); addEventListener('resize', size);
  function dark() {
    var t = document.documentElement.getAttribute('data-theme');
    return t ? t === 'dark' : (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  }
  var N = W < 600 ? 34 : 60, flakes = [], bursts = [];
  function mk(y) { return { x: Math.random() * W, y: y, r: 1.4 + Math.random() * 2.8, v: 18 + Math.random() * 30, ph: Math.random() * 6.3, sw: 8 + Math.random() * 18 }; }
  for (var i = 0; i < N; i++) flakes.push(mk(Math.random() * H));

  function crystal(x, y, r, rot, col, a) {
    cx.save(); cx.translate(x, y); cx.rotate(rot); cx.globalAlpha = a; cx.strokeStyle = col; cx.lineWidth = Math.max(1, r / 4); cx.lineCap = 'round';
    for (var k = 0; k < 6; k++) {
      cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(0, -r);
      cx.moveTo(0, -r * .55); cx.lineTo(r * .28, -r * .78); cx.moveTo(0, -r * .55); cx.lineTo(-r * .28, -r * .78);
      cx.stroke(); cx.rotate(Math.PI / 3);
    }
    cx.restore();
  }
  addEventListener('pointerdown', function (e) {
    var n = 12;
    for (var k = 0; k < n; k++) {
      var an = k / n * 6.283 + Math.random() * .4, sp = 70 + Math.random() * 120;
      bursts.push({ x: e.clientX, y: e.clientY, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp - 40, r: 5 + Math.random() * 6,
        rot: Math.random() * 6, vr: (Math.random() - .5) * 4, t: 0, life: 1.1 + Math.random() * .5, c: COLORS[k % COLORS.length] });
    }
  }, { passive: true });

  var last = performance.now();
  function frame(now) {
    var dt = Math.min((now - last) / 1000, .05); last = now;
    cx.clearRect(0, 0, W, H);
    var dk = dark();
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.v * dt; f.ph += dt * .8;
      var x = f.x + Math.sin(f.ph) * f.sw;
      if (f.y > H + 10) { flakes[i] = mk(-10); continue; }
      cx.beginPath(); cx.arc(x, f.y, f.r, 0, 6.283);
      cx.fillStyle = dk ? 'rgba(255,255,255,.75)' : (i % 3 ? 'rgba(188,155,225,.55)' : 'rgba(37,62,201,.22)');
      cx.fill();
    }
    for (var j = bursts.length - 1; j >= 0; j--) {
      var b = bursts[j]; b.t += dt;
      if (b.t > b.life) { bursts.splice(j, 1); continue; }
      b.vy += 120 * dt; b.vx *= (1 - 1.8 * dt); b.vy *= (1 - 1.2 * dt);
      b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt;
      crystal(b.x, b.y, b.r, b.rot, b.c, 1 - b.t / b.life);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  document.addEventListener('visibilitychange', function () { last = performance.now(); });
})();
