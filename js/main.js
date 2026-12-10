(function () {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NAMES = { hybrid: 'Hybrid', neural: 'Neural insight', command: 'Command center', ask: 'Ask Raji', bloom: 'Data bloom' };

  /* ---------- Theme switcher ---------- */
  const buttons = document.querySelectorAll('.themes button');
  function setTheme(t) {
    if (!NAMES[t]) t = 'hybrid';
    root.dataset.theme = t;
    buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.set === t));
    document.getElementById('tname').textContent = NAMES[t];
    try { localStorage.setItem('raji-theme', t); } catch (e) {}
    net.refresh();
  }
  buttons.forEach(b => b.addEventListener('click', () => setTheme(b.dataset.set)));
  document.getElementById('yr').textContent = new Date().getFullYear();

  /* ---------- Hero line: types once, then stays ---------- */
  const typed = document.getElementById('typed');
  const line = '> fund utilisation, variance and risks: one clear view for leaders.';
  if (reduce) typed.textContent = line;
  else {
    let i = 0; typed.classList.add('typing');
    (function step() {
      typed.textContent = line.slice(0, ++i);
      if (i < line.length) setTimeout(step, 26);
      else setTimeout(() => typed.classList.remove('typing'), 1200);
    })();
  }

  /* ---------- Reveal on scroll (once) + count-up ---------- */
  function countUp(el) {
    const end = +el.dataset.count;
    if (reduce) { el.textContent = end; return; }
    const t0 = performance.now(), dur = 1000;
    (function tick(now) {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0.18 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ---------- Ask Raji (preset answers, no AI calls) ---------- */
  const QA = [
    ['How do you keep a programme on budget?',
     'I started my career as an accountant, so I treat a budget as a working plan rather than a one-off number. At Isha Outreach I built budget proposals with programme managers, <b>tracked spending every month against funding guidelines</b> and ran internal audits so every rupee had a clear trail. I\'d bring the same rhythm to Sustainability: monthly accruals, short variance notes and one view of fund utilisation.'],
    ['Why move into Sustainability?',
     'My work has always sat where <b>money, data and people</b> meet: seven years in accounting, then HR operations, analytics and compensation. Sustainability programmes need exactly that mix: clear budgets, reliable data and people who keep cross-functional work moving. I want that structure to serve work that matters beyond one company.'],
    ['How do you present complex data to leaders?',
     'I start from the decision the leader has to make, not from the data. At CliniSys I turn people and finance metrics from <b>IBM Cognos and UKG</b> into short recommendations for HR Business Partners and regional leaders. Usually that\'s one page covering what changed, why it matters and what we need from you, with the detail in an appendix.'],
    ['How do you run project governance?',
     'I keep it simple and regular: a weekly status with KPIs and dependencies, a live <b>risk register and decision log</b>, and month-end cost reviews. I\'ve run ISO and SEZ audits and a regional reward cycle this way, so records are always audit-ready and risks come up early, not late.'],
    ['What tools do you use?',
     '<b>Advanced Excel and PowerPoint</b> every day, plus IBM Cognos, UKG (UltiPro), HiBOB, Salesforce and Tally ERP 9. I haven\'t used SAP or Coupa hands-on yet. I pick up new systems quickly, and I\'ve trained teams on every system rollout I\'ve led.'],
    ['How do you work across countries and time zones?',
     'CliniSys is a global organisation, so I apply <b>global policies while adapting them to local needs</b> every day. I communicate early, write things down and make sure every action has a clear owner, which matters most when half the team is asleep.']
  ];
  const msgs = document.getElementById('msgs'), sugg = document.getElementById('sugg');
  function add(cls, html) { const d = document.createElement('div'); d.className = 'm ' + cls; d.innerHTML = html; msgs.appendChild(d); return d; }
  add('a', 'Hi, I\'m Raji. Pick a question below and I\'ll answer it the way I would in an interview.');
  QA.forEach(([q, a]) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = q;
    b.addEventListener('click', () => {
      b.disabled = true;
      add('u', q);
      const reply = add('a', '');
      if (reduce) { reply.innerHTML = a; return; }
      reply.textContent = '…';
      setTimeout(() => { reply.innerHTML = a; reply.style.opacity = 0; reply.style.transition = 'opacity .4s'; requestAnimationFrame(() => reply.style.opacity = 1); }, 500);
    });
    sugg.appendChild(b);
  });

  /* ---------- Background network: slow, faint, pauses when not needed ---------- */
  const net = (function () {
    const c = document.getElementById('net'), x = c.getContext('2d');
    let W, H, P = [], raf = null, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function size() { W = c.width = innerWidth * dpr; H = c.height = innerHeight * dpr; }
    function seed() { P = []; const n = innerWidth < 700 ? 28 : 48; for (let i = 0; i < n; i++) P.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22 }); }
    function on() { return getComputedStyle(root).getPropertyValue('--net').trim() !== '0'; }
    function frame(move) {
      const cs = getComputedStyle(root), node = cs.getPropertyValue('--node').trim(), link = cs.getPropertyValue('--link').trim(), D = 140 * dpr;
      x.clearRect(0, 0, W, H);
      for (const p of P) { if (move) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; } }
      x.lineWidth = dpr;
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
        const a = P[i], b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < D) { x.strokeStyle = `rgba(${link},${(1 - d / D) * .22})`; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
      }
      x.fillStyle = `rgba(${node},.55)`;
      for (const p of P) { x.beginPath(); x.arc(p.x, p.y, 1.6 * dpr, 0, 7); x.fill(); }
    }
    function loop() { frame(true); raf = requestAnimationFrame(loop); }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }
    function refresh() {
      stop();
      if (!on() || document.hidden) return;
      if (reduce) frame(false); else loop();
    }
    size(); seed();
    addEventListener('resize', () => { size(); seed(); refresh(); });
    document.addEventListener('visibilitychange', refresh);
    return { refresh };
  })();

  setTheme(root.dataset.theme);
})();
