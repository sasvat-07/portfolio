/* ============================================================
   SASVAT S R — PORTFOLIO JAVASCRIPT
   ============================================================ */

document.documentElement.classList.add('js-enabled');

// ── Particles canvas ──────────────────────────────────────────
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animFrame;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.r = Math.random() * 1.5 + 0.3;
    this.vx = (Math.random() - 0.5) * 0.25;
    this.vy = (Math.random() - 0.5) * 0.25;
    this.alpha = Math.random() * 0.4 + 0.05;
    this.color = Math.random() > 0.5 ? '0,255,102' : '0,229,255';
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
    ctx.fill();
  }
}

// Create 80 particles
for (let i = 0; i < 80; i++) particles.push(new Particle());

function drawConnections() {
  const dist = 130;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < dist) {
        const alpha = (1 - d / dist) * 0.08;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(0,255,102,${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  animFrame = requestAnimationFrame(animateParticles);
}
animateParticles();

// ── Navbar scroll effect ───────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

// ── Hamburger menu ─────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ── Smooth active nav links ────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function setActiveNav() {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(a => {
        a.style.color = '';
        if (a.getAttribute('href') === `#${id}`) a.style.color = '#f1f5f9';
      });
    }
  });
}
window.addEventListener('scroll', setActiveNav, { passive: true });

// ── Intersection Observer — Reveal animations ──────────────────
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = parseFloat(getComputedStyle(el).animationDelay || 0) * 1000;
      const baseDelay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
      setTimeout(() => {
        el.classList.add('revealed');
      }, delay + baseDelay);
      observer.unobserve(el);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach((el, i) => {
  if (!el.style.transitionDelay) {
    // stagger siblings in same parent
    const siblings = [...el.parentElement.children].filter(c => c.classList.contains('reveal-up') || c.classList.contains('reveal-left') || c.classList.contains('reveal-right'));
    const idx = siblings.indexOf(el);
    if (idx > 0) el.style.transitionDelay = `${idx * 0.1}s`;
  }
  observer.observe(el);
});

// ── Skill bars animate when revealed ─────────────────────────
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-card').forEach(card => skillObserver.observe(card));

// ── Cursor glow effect ─────────────────────────────────────────
const glow = document.createElement('div');
glow.style.cssText = `
  position:fixed; pointer-events:none; z-index:9999;
  width:400px; height:400px; border-radius:50%;
  background:radial-gradient(circle, rgba(0,255,102,0.04) 0%, transparent 65%);
  transform:translate(-50%,-50%);
  transition:left 0.12s ease, top 0.12s ease;
  left:-200px; top:-200px;
`;
document.body.appendChild(glow);
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
}, { passive: true });

// ── Tilt effect on project cards ──────────────────────────────
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `translateY(-6px) rotateX(${-dy * 5}deg) rotateY(${dx * 5}deg)`;
    card.style.transition = 'transform 0.1s ease, box-shadow 0.35s ease, border-color 0.35s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease, box-shadow 0.35s ease, border-color 0.35s ease';
  });
});

// ── Typed text in hero ─────────────────────────────────────────
const roles = ['Full-Stack Developer', 'Flutter Enthusiast', 'Spring Boot Engineer', 'Problem Solver', 'CS Student @ SNU'];
let roleIdx = 0, charIdx = 0, isDeleting = false;

const typedSpan = document.createElement('span');
typedSpan.style.cssText = `
  display:block; color:#00ff66; font-size:1rem; font-weight:500;
  font-family: var(--font-mono), monospace;
  min-height:1.5rem; margin-top:12px; letter-spacing:0.02em;
`;
const heroSub = document.querySelector('.hero-sub');
if (heroSub) heroSub.parentNode.insertBefore(typedSpan, heroSub);

const cursor = document.createElement('span');
cursor.textContent = '_';
cursor.style.cssText = `
  color:#00ff66; margin-left:2px; font-weight:300;
  animation: blink 1.5s step-end infinite;
`;
const blinkStyle = document.createElement('style');
blinkStyle.textContent = `@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`;
document.head.appendChild(blinkStyle);
typedSpan.appendChild(cursor);

function typeRole() {
  const role = roles[roleIdx];
  let text = isDeleting ? role.substring(0, charIdx - 1) : role.substring(0, charIdx + 1);
  charIdx = isDeleting ? charIdx - 1 : charIdx + 1;

  typedSpan.textContent = 'sasvat@snu:~$ ' + text;
  typedSpan.appendChild(cursor);

  let speed = isDeleting ? 50 : 90;

  if (!isDeleting && charIdx === role.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    speed = 400;
  }
  setTimeout(typeRole, speed);
}
setTimeout(typeRole, 1200);

// ── Number counter animation (stats) ──────────────────────────
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1500;
  const startTime = performance.now();

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(eased * parseFloat(target));
    el.textContent = value + suffix;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target + suffix;
  }
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-num').forEach(num => {
        const txt = num.textContent;
        const hasPlus = txt.includes('+');
        const val = txt.replace('+', '');
        animateCounter(num, val, hasPlus ? '+' : '');
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });
const statsEl = document.querySelector('.hero-stats');
if (statsEl) statsObserver.observe(statsEl);

// ── Scroll progress bar ────────────────────────────────────────
const progressBar = document.createElement('div');
progressBar.style.cssText = `
  position:fixed; top:0; left:0; height:3px; width:0%;
  background:linear-gradient(90deg,#00ff66,#00e5ff);
  z-index:200; transition:width 0.1s linear;
  box-shadow:0 0 10px rgba(0,255,102,0.6);
`;
document.body.prepend(progressBar);
window.addEventListener('scroll', () => {
  const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
  progressBar.style.width = scrolled + '%';
}, { passive: true });
