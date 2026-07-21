/* ============================================
   GABRIELE LOPES LEITE — Portfolio JS
   ============================================ */

'use strict';

// ── THEME TOGGLE ──────────────────────────────
const html        = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');

// Lê o tema salvo; se não houver, usa 'dark'
let savedTheme = 'dark';
try {
  savedTheme = localStorage.getItem('theme') || 'dark';
} catch (e) {
  // localStorage pode não estar disponível (ex: Safari privado)
}

setTheme(savedTheme);

function setTheme(theme) {
  html.setAttribute('data-theme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  try {
    localStorage.setItem('theme', theme);
  } catch (e) {}
}

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});

// ── MOBILE NAV ────────────────────────────────
const burger   = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = burger.querySelectorAll('span');
  const isOpen = navLinks.classList.contains('open');
  spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
  spans[1].style.opacity   = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = burger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity   = '1';
    spans[2].style.transform = '';
  });
});

// ── TYPING EFFECT ─────────────────────────────
const phrases = [
  'Estudante de TI',
  'Desenvolvedora em Formação',
  'Futura profissional de TI',
];

let phraseIdx = 0;
let charIdx   = 0;
let deleting  = false;
const typingEl = document.getElementById('typingText');

function type() {
  const phrase = phrases[phraseIdx];
  if (!deleting) {
    typingEl.textContent = phrase.slice(0, ++charIdx);
    if (charIdx === phrase.length) {
      deleting = true;
      setTimeout(type, 2000);
      return;
    }
  } else {
    typingEl.textContent = phrase.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
  }
  setTimeout(type, deleting ? 45 : 80);
}
type();

// ── HERO CANVAS PARTICLES ─────────────────────
(function initCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  const SYMBOLS = ['{ }', '< />', '0x', '01', '//', '#!/', '>>',
                   'fn()', '::', '===', '=>', '&&', '||', '[]', '**'];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function Particle() {
    this.reset();
  }

  Particle.prototype.reset = function () {
    this.x     = Math.random() * W;
    this.y     = Math.random() * H + H;
    this.speed = 0.3 + Math.random() * 0.6;
    this.size  = 0.65 + Math.random() * 0.8;
    this.alpha = 0.06 + Math.random() * 0.14;
    this.sym   = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
    this.drift = (Math.random() - 0.5) * 0.25;
  };

  Particle.prototype.update = function () {
    this.y -= this.speed;
    this.x += this.drift;
    if (this.y < -30) this.reset();
  };

  Particle.prototype.draw = function () {
    const dark = html.getAttribute('data-theme') === 'dark';
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle   = dark ? '#9B6BFF' : '#7C4DFF';
    ctx.font        = `${this.size}rem 'JetBrains Mono', monospace`;
    ctx.fillText(this.sym, this.x, this.y);
    ctx.restore();
  };

  function init() {
    resize();
    particles = Array.from({ length: 55 }, () => {
      const p = new Particle();
      p.y = Math.random() * H;
      return p;
    });
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize, { passive: true });
  init();
  loop();
})();

// ── SCROLL REVEAL ─────────────────────────────
// Usa IntersectionObserver para revelar elementos ao fazer scroll
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Opcional: parar de observar após revelar
        // revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => revealObserver.observe(el));
} else {
  // Fallback para navegadores sem suporte: mostrar tudo
  revealEls.forEach(el => el.classList.add('visible'));
}

// ── SKILL BARS ────────────────────────────────
const skillBars = document.querySelectorAll('.skill-bar');

if ('IntersectionObserver' in window) {
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const level = bar.getAttribute('data-level') || 0;
        setTimeout(() => { bar.style.width = level + '%'; }, 200);
        barObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  skillBars.forEach(bar => barObserver.observe(bar));
} else {
  skillBars.forEach(bar => {
    bar.style.width = (bar.getAttribute('data-level') || 0) + '%';
  });
}

// ── NAV LINK ATIVO AO SCROLLAR ────────────────
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav__links a');

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => {
          a.classList.remove('active');
          if (a.getAttribute('href') === '#' + entry.target.id) {
            a.classList.add('active');
          }
        });
      }
    });
  }, { rootMargin: '-50% 0px -50% 0px' });

  sections.forEach(s => sectionObserver.observe(s));
}

// ── TERMINAL TYPE-IN EFFECT ───────────────────
const termLines = document.querySelectorAll('#terminalBody .t-item, #terminalBody .t-comment');
const terminal  = document.querySelector('.terminal');

if (terminal && 'IntersectionObserver' in window) {
  const termObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      termLines.forEach((line, i) => {
        line.style.opacity = '0';
        setTimeout(() => {
          line.style.transition = 'opacity 0.3s ease';
          line.style.opacity = '1';
        }, i * 90);
      });
      termObserver.disconnect();
    }
  }, { threshold: 0.2 });

  termObserver.observe(terminal);
}

// ── SOFT CARDS STAGGER ────────────────────────
document.querySelectorAll('.soft-card').forEach((card, i) => {
  card.style.transitionDelay = (i * 0.06) + 's';
});

// ── DOWNLOAD CV (placeholder) ─────────────────
['downloadCV', 'downloadCV2'].forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('click', (e) => {
    e.preventDefault();
    alert('📄 Currículo em breve! Substitua este alert pelo link do PDF real.');
  });
});

// ── NAV SCROLL EFFECT ─────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) {
    nav.style.borderBottomColor = 'var(--border)';
  } else {
    nav.style.borderBottomColor = 'transparent';
  }
}, { passive: true });