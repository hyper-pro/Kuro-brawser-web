(() => {
  'use strict';

  // -------------------------------------------------------------------------
  // 1. Theme Toggle (Midnight Anime Dark / Sakura Light)
  // -------------------------------------------------------------------------
  const html = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const savedTheme = localStorage.getItem('kuro-site-theme') || 'midnight';
  const applyTheme = (mode) => {
    html.setAttribute('data-theme', mode);
    localStorage.setItem('kuro-site-theme', mode);
    if (themeIcon) themeIcon.textContent = mode === 'midnight' ? '🌸' : '🌙';
  };
  applyTheme(savedTheme);
  themeBtn?.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'midnight' ? 'sakura' : 'midnight';
    applyTheme(next);
  });

  // -------------------------------------------------------------------------
  // 2. Mobile Navigation Drawer
  // -------------------------------------------------------------------------
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileBtn?.addEventListener('click', () => {
    const open = mobileDrawer.hasAttribute('hidden');
    if (open) {
      mobileDrawer.removeAttribute('hidden');
      mobileBtn.setAttribute('aria-expanded', 'true');
    } else {
      mobileDrawer.setAttribute('hidden', '');
      mobileBtn.setAttribute('aria-expanded', 'false');
    }
  });
  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.setAttribute('hidden', '');
      mobileBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // -------------------------------------------------------------------------
  // 3. Live 12-Hour Clock inside Interactive Browser Mockup
  // -------------------------------------------------------------------------
  const clockTime = document.getElementById('mockClockTime');
  const clockPeriod = document.getElementById('mockClockPeriod');
  const updateClock = () => {
    const now = new Date();
    const hrs = now.getHours();
    const h12 = hrs % 12 || 12;
    const mins = String(now.getMinutes()).padStart(2, '0');
    if (clockTime) clockTime.textContent = `${h12}:${mins}`;
    if (clockPeriod) clockPeriod.textContent = hrs >= 12 ? 'PM' : 'AM';
  };
  updateClock();
  setInterval(updateClock, 1000);

  // Subtle counter drift on mockup shield badge
  const mockBlocked = document.getElementById('mockBlocked');
  const mockToday = document.getElementById('mockGhostedToday');
  let blockCount = 284;
  setInterval(() => {
    if (document.hidden) return;
    if (Math.random() > 0.55) {
      blockCount += Math.floor(Math.random() * 2) + 1;
      if (mockBlocked) mockBlocked.textContent = String(blockCount);
      if (mockToday) mockToday.textContent = String(blockCount);
    }
  }, 3200);

  // -------------------------------------------------------------------------
  // 4. Hero Orb Subtle Parallax
  // -------------------------------------------------------------------------
  const heroOrb = document.getElementById('heroOrb');
  if (heroOrb && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      const dx = (e.clientX / window.innerWidth - 0.5) * 14;
      const dy = (e.clientY / window.innerHeight - 0.5) * 14;
      heroOrb.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    }, { passive: true });
  }

  // -------------------------------------------------------------------------
  // 5. Scroll Reveal Animations
  // -------------------------------------------------------------------------
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // -------------------------------------------------------------------------
  // 6. Interactive Ghost 200 OK Stealth Simulator
  // -------------------------------------------------------------------------
  const PROBES = [
    {
      name: '1. Bait Script (adsbygoogle.js)',
      ghost: { pass: true, detail: 'HTTP 200 OK · onload fired cleanly from in-memory JS stub.' },
      standard: { pass: false, detail: 'net::ERR_BLOCKED_BY_CLIENT · onerror triggered!' },
    },
    {
      name: '2. Video Pre-Roll (VAST 3.0 XML)',
      ghost: { pass: true, detail: 'HTTP 200 OK · <?xml><VAST version="3.0"></VAST> (instant skip)' },
      standard: { pass: false, detail: 'Fetch rejected · Player stuck waiting for ad timeout.' },
    },
    {
      name: '3. Cloaked XHR (gpt.js)',
      ghost: { pass: true, detail: 'readyState=4 · status=200 OK · dynamic CORS echoed.' },
      standard: { pass: false, detail: 'XHR error event · Anti-adblock wall activated.' },
    },
    {
      name: '4. BlockAdBlock / FuckAdBlock',
      ghost: { pass: true, detail: 'onNotDetected() fired · canRunAds=true · isAdBlockActive=false' },
      standard: { pass: false, detail: 'onDetected() fired · Content locked behind paywall.' },
    },
    {
      name: '5. Phantom Bait Element (.adsbox)',
      ghost: { pass: true, detail: 'offset=300×250 · display=block · off-screen (-9999px).' },
      standard: { pass: false, detail: 'offsetHeight=0 · display=none (easily caught!)' },
    },
    {
      name: '6. Monetag Vignette ("1 step left")',
      ghost: { pass: true, detail: 'Neutralized via Shadow-DOM observer + script cloak.' },
      standard: { pass: false, detail: 'Fake download modal hijacked the screen.' },
    },
    {
      name: '7. Click-Anywhere Popunder',
      ghost: { pass: true, detail: 'window.open() & AFU redirect chain silently denied.' },
      standard: { pass: false, detail: 'New tab opened to rotating affiliate ad site.' },
    },
    {
      name: '8. Function.toString() Cloak',
      ghost: { pass: true, detail: 'fetch() & XHR.open() report function () { [native code] }' },
      standard: { pass: false, detail: 'Missing cloaking · Monkey-patch detected by site.' },
    },
  ];

  const simGrid = document.getElementById('simGrid');
  const simScore = document.getElementById('simScore');
  const simScoreLabel = document.getElementById('simScoreLabel');
  const ghostBtn = document.getElementById('simGhostBtn');
  const stdBtn = document.getElementById('simStdBtn');
  const runBtn = document.getElementById('runSimBtn');
  let simMode = 'ghost';
  let simRunId = 0;

  const renderProbes = (items) => {
    if (!simGrid) return;
    simGrid.innerHTML = items
      .map(
        (p) => `
      <div class="probe-card">
        <div class="probe-top">
          <div class="probe-name">${p.name}</div>
          <span class="probe-badge ${p.state}">${p.label}</span>
        </div>
        <div class="probe-detail">${p.detail}</div>
      </div>`,
      )
      .join('');
  };

  const runSimulation = (mode) => {
    const myRun = ++simRunId;
    const state = PROBES.map((p) => ({
      name: p.name,
      state: 'run',
      label: 'TESTING',
      detail: 'Executing probe against active shield…',
    }));
    renderProbes(state);
    if (simScore) {
      simScore.textContent = '…';
      simScore.className = 'mono';
    }
    if (simScoreLabel) simScoreLabel.textContent = 'RUNNING';

    let passed = 0;
    PROBES.forEach((p, idx) => {
      setTimeout(() => {
        if (myRun !== simRunId) return;
        const outcome = mode === 'ghost' ? p.ghost : p.standard;
        if (outcome.pass) passed++;
        state[idx] = {
          name: p.name,
          state: outcome.pass ? 'pass' : 'fail',
          label: outcome.pass ? 'UNDETECTED' : 'DETECTED',
          detail: outcome.detail,
        };
        renderProbes(state);

        if (idx === PROBES.length - 1) {
          const pct = Math.round((passed / PROBES.length) * 100);
          if (simScore) {
            simScore.textContent = `${pct}%`;
            simScore.className = pct === 100 ? 'mono' : 'mono bad';
          }
          if (simScoreLabel) {
            simScoreLabel.textContent = pct === 100 ? 'UNDETECTED' : 'DETECTED BY SITE';
          }
        }
      }, 140 * (idx + 1));
    });
  };

  ghostBtn?.addEventListener('click', () => {
    simMode = 'ghost';
    ghostBtn.classList.add('active');
    stdBtn?.classList.remove('active');
    runSimulation('ghost');
  });
  stdBtn?.addEventListener('click', () => {
    simMode = 'standard';
    stdBtn.classList.add('active');
    ghostBtn?.classList.remove('active');
    runSimulation('standard');
  });
  runBtn?.addEventListener('click', () => runSimulation(simMode));

  // Initial instant render in Ghost mode
  renderProbes(
    PROBES.map((p) => ({
      name: p.name,
      state: 'pass',
      label: 'UNDETECTED',
      detail: p.ghost.detail,
    })),
  );

  // -------------------------------------------------------------------------
  // 7. GPU-Friendly Drifting Sakura Petals Canvas
  // -------------------------------------------------------------------------
  const canvas = document.getElementById('sakuraCanvas');
  const ctx = canvas?.getContext('2d');
  if (canvas && ctx && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const palette = ['#f472b6', '#fbcfe8', '#fb7185', '#a78bfa'];
    const count = w < 640 ? 16 : 30;
    const petals = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 3 + Math.random() * 4.2,
      vx: -0.35 - Math.random() * 0.55,
      vy: 0.45 + Math.random() * 0.85,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.03,
      sway: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.4,
      color: palette[i % palette.length],
    }));

    const tick = () => {
      if (document.hidden) {
        setTimeout(() => requestAnimationFrame(tick), 400);
        return;
      }
      ctx.clearRect(0, 0, w, h);
      for (const p of petals) {
        p.sway += 0.016;
        p.x += p.vx + Math.sin(p.sway) * 0.4;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y > h + 20) {
          p.y = -18;
          p.x = Math.random() * w + 50;
        }
        if (p.x < -30) p.x = w + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.4, p.r * 0.7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
})();
