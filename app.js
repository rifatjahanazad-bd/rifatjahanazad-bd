const TECH_ITEMS = [
  { name: 'Python', code: 'PY', bg: '#eff6ff', fg: '#2563eb' },
  { name: 'FastAPI', code: 'FA', bg: '#f0fdf4', fg: '#16a34a' },
  { name: 'Flask', code: 'FL', bg: '#fef2f2', fg: '#dc2626' },
  { name: 'C / C++', code: 'C++', bg: '#fefce8', fg: '#b45309' },
  { name: 'PostgreSQL', code: 'PG', bg: '#eff6ff', fg: '#2563eb' },
  { name: 'MySQL', code: 'SQL', bg: '#f0fdf4', fg: '#16a34a' },
  { name: 'Redis', code: 'RD', bg: '#fef2f2', fg: '#dc2626' },
  { name: 'OpenRouter', code: 'OR', bg: '#fefce8', fg: '#b45309' },
  { name: 'OpenAI API', code: 'AI', bg: '#eff6ff', fg: '#2563eb' },
  { name: 'Claude API', code: 'CL', bg: '#f0fdf4', fg: '#16a34a' },
  { name: 'Gemini', code: 'GM', bg: '#fef2f2', fg: '#dc2626' },
  { name: 'Pydantic', code: 'PD', bg: '#fefce8', fg: '#b45309' },
  { name: 'Playwright', code: 'PW', bg: '#eff6ff', fg: '#2563eb' },
  { name: 'Selenium', code: 'SE', bg: '#f0fdf4', fg: '#16a34a' },
  { name: 'Pandas', code: 'PA', bg: '#fef2f2', fg: '#dc2626' },
  { name: 'NumPy', code: 'NP', bg: '#fefce8', fg: '#b45309' },
  { name: 'OpenCV', code: 'CV', bg: '#eff6ff', fg: '#2563eb' },
  { name: 'PIL', code: 'PIL', bg: '#f0fdf4', fg: '#16a34a' },
  { name: 'Docker', code: 'DK', bg: '#fef2f2', fg: '#dc2626' },
  { name: 'Git & GitHub', code: 'GIT', bg: '#fefce8', fg: '#b45309' },
  { name: 'Linux / Bash', code: 'SH', bg: '#eff6ff', fg: '#2563eb' },
  { name: 'Postman', code: 'PM', bg: '#f0fdf4', fg: '#16a34a' },
  { name: 'Jira', code: 'JR', bg: '#fef2f2', fg: '#dc2626' },
  { name: 'Figma', code: 'FG', bg: '#fefce8', fg: '#b45309' }
];

const PROJECTS = [
  {
    year: '2026',
    date: '2026 · Render Free Tier (may take a moment to wake)',
    title: 'Decode This Job — AI Career Intelligence',
    category: 'ai',
    color: 'green',
    badge: 'DJ',
    url: 'https://decode-this-job.onrender.com/',
    desc: 'Full-stack FastAPI web service using multi-provider LLM gateways via OpenRouter and Pydantic constraint-based schemas to parse job descriptions, highlight skill gaps, and generate structured learning roadmaps and interview questions. Note: hosted on Render free tier, so cold starts may take ~30–50 seconds.',
    stack: ['Python', 'FastAPI', 'OpenRouter', 'Pydantic', 'Render']
  },
  {
    year: '2026',
    date: '2026',
    title: 'AI English Coach',
    category: 'ai',
    color: 'red',
    badge: 'EC',
    url: 'https://github.com/rifatjahanazad-bd/AI-English-Coach',
    desc: 'IELTS speaking coach web app and Python audio evaluator using sounddevice and wave for live audio capture, providing structured feedback on speaking fluency, grammar, and pronunciation.',
    stack: ['Python', 'JavaScript', 'SoundDevice', 'Wave']
  },
  {
    year: '2025',
    date: '2025',
    title: 'Semantic Scraper',
    category: 'automation',
    color: 'yellow',
    badge: 'SS',
    url: 'https://github.com/rifatjahanazad-bd/Semantic-Scraper',
    desc: 'Experimental healthcare web extraction pipeline using Playwright, Selenium, Pydantic, MySQL, and a local LLM to navigate dynamic pages and convert unstructured website content into validated JSON records.',
    stack: ['Python', 'Playwright', 'Selenium', 'Pydantic', 'MySQL']
  },
  {
    year: '2025',
    date: '2025',
    title: 'Task Automations & Scripts',
    category: 'automation',
    color: 'blue',
    badge: 'TA',
    url: 'https://github.com/rifatjahanazad-bd/Task-Automations-and-Scripts',
    desc: 'Collection of Python OOP and file I/O automation scripts for repetitive data entry, browser workflows, data validation, and batch file processing.',
    stack: ['Python', 'Selenium', 'Playwright', 'Pandas', 'OOP']
  },
  {
    year: '2025',
    date: '2025',
    title: 'Banking Application',
    category: 'core',
    color: 'green',
    badge: 'BK',
    url: 'https://github.com/rifatjahanazad-bd/Banking-Application',
    desc: 'Python-based banking application implementing object-oriented architecture and core account transaction workflows.',
    stack: ['Python', 'OOP']
  },
  {
    year: '2025',
    date: '2025',
    title: 'Space Highlighter',
    category: 'core',
    color: 'red',
    badge: 'SH',
    url: 'https://github.com/rifatjahanazad-bd/Space-Highlighter',
    desc: 'Lightweight JavaScript utility that instantly highlights text inputs containing accidental leading or trailing whitespace to prevent data-entry errors.',
    stack: ['JavaScript', 'HTML', 'CSS']
  },
  {
    year: '2025',
    date: '2025',
    title: 'Reddit Community Behavior',
    category: 'automation',
    color: 'yellow',
    badge: 'RC',
    url: 'https://github.com/rifatjahanazad-bd/reddit-community-behavior',
    desc: 'Python data analysis repository exploring Reddit community interaction and behavioral patterns.',
    stack: ['Python', 'Data Analysis']
  },
  {
    year: '2024',
    date: '2024',
    title: 'Data Structures & Algorithm Practices',
    category: 'core',
    color: 'blue',
    badge: 'DSA',
    url: 'https://github.com/rifatjahanazad-bd/Data-Structures-and-Algorithm-Practices',
    desc: 'Data Structures and Algorithms practice repository in C++, covering core problem-solving patterns for competitive programming and backend interviews.',
    stack: ['C++', 'DSA', 'LeetCode']
  }
];

function renderTechGrid() {
  const grid = document.getElementById('tech-grid');
  grid.innerHTML = TECH_ITEMS.map(item => `
    <div class="tech-item">
      <div class="tech-badge" style="background:${item.bg};color:${item.fg};">${item.code}</div>
      <span>${item.name}</span>
    </div>
  `).join('');
}

function getBadgeStyle(color) {
  const map = {
    blue: 'background:var(--blue-soft);color:var(--blue);',
    green: 'background:var(--green-soft);color:var(--green);',
    red: 'background:var(--red-soft);color:var(--red);',
    yellow: 'background:var(--yellow-soft);color:var(--yellow-text);'
  };
  return map[color] || map.blue;
}

function renderProjects(filter = 'all') {
  const container = document.getElementById('projects-timeline');
  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === filter);
  let lastYear = null;
  let html = '';

  filtered.forEach((p, idx) => {
    if (p.year !== lastYear) {
      lastYear = p.year;
      html += `<div class="tl-year-marker" data-year="${p.year}"><span class="tl-year-badge">${p.year}</span></div>`;
    }
    const extHtml = p.url
      ? `<a href="${p.url}" target="_blank" rel="noopener" class="ext-link" title="Open Project" onclick="event.stopPropagation()">
           <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
         </a>`
      : '';
    html += `
      <div class="tl-card ${idx === 0 ? 'open' : ''}" data-year="${p.year}">
        <div class="tl-card-head" onclick="toggleCard(this)">
          <div class="tl-card-left">
            <div class="tl-logo" style="${getBadgeStyle(p.color)}">${p.badge}</div>
            <div>
              <div class="tl-title">${p.title}</div>
              <div class="tl-date">${p.date}</div>
            </div>
          </div>
          <div class="tl-actions">
            ${extHtml}
            <button type="button" class="chevron-btn" aria-label="Toggle description">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
          </div>
        </div>
        <div class="tl-body">
          <p>${p.desc}</p>
          <div class="stack-row">
            ${p.stack.map(s => `<span class="stack-chip">${s}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
  updateStickyYears();
}

function toggleCard(headEl) {
  headEl.closest('.tl-card').classList.toggle('open');
}

function showPage(pageId) {
  const valid = ['home', 'about', 'career', 'projects', 'certificates'];
  const target = valid.includes(pageId) ? pageId : 'home';
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(b => b.classList.remove('active'));
  document.getElementById(target).classList.add('active');
  const activeBtn = document.querySelector(`.nav-link[data-page="${target}"]`);
  if (activeBtn) activeBtn.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'instant' });
  try { history.replaceState(null, '', '#' + target); } catch (e) {}
  updateStickyYears();
}

function updateStickyYears() {
  const updateFor = (timelineId, pillId) => {
    const pill = document.getElementById(pillId);
    const tl = document.getElementById(timelineId);
    if (!pill || !tl) return;
    const markers = tl.querySelectorAll('.tl-year-marker');
    let current = markers.length ? markers[0].dataset.year : '';
    markers.forEach(m => {
      if (m.getBoundingClientRect().top <= 160) current = m.dataset.year;
    });
    if (current) pill.textContent = current;
  };
  updateFor('career-timeline', 'career-sticky-year');
  updateFor('projects-timeline', 'projects-sticky-year');
}

function closeCvAndGo(page) {
  document.getElementById('cv-modal').classList.remove('open');
  showPage(page);
}

// Event Listeners
document.querySelectorAll('.nav-link').forEach(btn => {
  btn.addEventListener('click', () => showPage(btn.dataset.page));
});

document.querySelectorAll('#project-filters .filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#project-filters .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

document.getElementById('open-cv-btn').addEventListener('click', () => {
  document.getElementById('cv-modal').classList.add('open');
});
document.getElementById('close-cv-btn').addEventListener('click', () => {
  document.getElementById('cv-modal').classList.remove('open');
});
document.getElementById('cv-modal').addEventListener('click', e => {
  if (e.target.id === 'cv-modal') e.target.classList.remove('open');
});

const backTopBtn = document.getElementById('back-to-top');
backTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

window.addEventListener('scroll', () => {
  if (window.scrollY > 260) backTopBtn.classList.add('visible');
  else backTopBtn.classList.remove('visible');
  updateStickyYears();
});

// Multi-color Light Theme Particle Constellation (Blue, Green, Red, Yellow)
(function initParticles() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  const PALETTE = [
    { hex: '#2563eb', rgb: '37, 99, 235' },   // Blue
    { hex: '#16a34a', rgb: '22, 163, 74' },   // Green
    { hex: '#dc2626', rgb: '220, 38, 38' },   // Red
    { hex: '#eab308', rgb: '234, 179, 8' }    // Yellow
  ];
  let W = 0, H = 0, particles = [];
  const mouse = { x: -9999, y: -9999 };
  const COUNT = 64, MAX_DIST = 140, MOUSE_DIST = 160;

  function getViewportSize() {
    const w = Math.max(window.innerWidth || 0, document.documentElement.clientWidth || 0, 320);
    const h = Math.max(window.innerHeight || 0, document.documentElement.clientHeight || 0, 480);
    return { w, h };
  }

  function scatterParticles() {
    const cols = Math.ceil(Math.sqrt(COUNT * (W / Math.max(H, 1))));
    const rows = Math.ceil(COUNT / Math.max(cols, 1));
    const cellW = W / Math.max(cols, 1);
    const cellH = H / Math.max(rows, 1);
    particles = Array.from({ length: COUNT }, (_, i) => {
      const c = PALETTE[i % PALETTE.length];
      const col = i % cols;
      const row = Math.floor(i / cols);
      return {
        x: Math.min(W - 4, Math.max(4, (col + Math.random()) * cellW)),
        y: Math.min(H - 4, Math.max(4, (row + Math.random()) * cellH)),
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        r: Math.random() * 2.3 + 1.4,
        c
      };
    });
  }

  function resize() {
    const prevW = W, prevH = H;
    const { w, h } = getViewportSize();
    W = canvas.width = w;
    H = canvas.height = h;
    if (!particles.length || prevW === 0 || Math.abs(w - prevW) > 120 || Math.abs(h - prevH) > 160) {
      scatterParticles();
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < MAX_DIST) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${a.c.rgb}, ${(1 - d / MAX_DIST) * 0.20})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (dm < MOUSE_DIST) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(${a.c.rgb}, ${(1 - dm / MOUSE_DIST) * 0.36})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    }

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.c.rgb}, 0.72)`;
      ctx.fill();
    });

    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('load', resize);
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });
  resize();
  animate();
})();

// Initialize
renderTechGrid();
renderProjects('all');
if (window.location.hash) {
  showPage(window.location.hash.replace('#', ''));
}
