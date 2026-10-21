/* ============================================================
   SASVAT S R — PORTFOLIO JAVASCRIPT
   ============================================================ */

document.documentElement.classList.add('js-enabled');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── Navbar + active link ───────────────────────────────────────
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function onScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  const scrollY = window.scrollY + window.innerHeight * 0.35;
  let current = '';
  sections.forEach(section => {
    const top = section.getBoundingClientRect().top + window.scrollY;
    if (scrollY >= top) current = section.id;
  });
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ── Reveal: items arrive in reading order ──────────────────────
const revealEls = document.querySelectorAll('.reveal-up');

revealEls.forEach(el => {
  const siblings = [...el.parentElement.querySelectorAll(':scope > .reveal-up')];
  el.style.setProperty('--d', `${Math.min(siblings.indexOf(el), 3) * 70}ms`);
});

if (reduceMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach(el => el.classList.add('revealed'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
  revealEls.forEach(el => observer.observe(el));
}

// ── Typed text under the details ──────────────────────────────────
const roles = ['Full-Stack Developer', 'Flutter Enthusiast', 'Spring Boot Engineer', 'Problem Solver', 'CS Student @ SNU'];
let roleIdx = 0, charIdx = 0, isDeleting = false;

const typedLine = document.createElement('code');
typedLine.className = 'hero-typed';
const typedText = document.createTextNode('sasvat@snu:~$ ');
const caret = document.createElement('span');
caret.className = 'caret';
caret.setAttribute('aria-hidden', 'true');
typedLine.append(typedText, caret);

const heroMeta = document.querySelector('.hero-meta');
if (heroMeta) heroMeta.after(typedLine);

function typeRole() {
  const role = roles[roleIdx];
  const text = isDeleting ? role.substring(0, charIdx - 1) : role.substring(0, charIdx + 1);
  charIdx = isDeleting ? charIdx - 1 : charIdx + 1;

  typedText.textContent = 'sasvat@snu:~$ ' + text;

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
if (reduceMotion) typedText.textContent = 'sasvat@snu:~$ ' + roles[0];
else setTimeout(typeRole, 1200);

// ── Number counter animation (stats) ──────────────────────────
function animateCounter(el, target, suffix = '') {
  const duration = 1400;
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * parseFloat(target)) + suffix;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target + suffix;
  }
  requestAnimationFrame(update);
}

if (!reduceMotion) {
  document.querySelectorAll('.stat-num').forEach(num => {
    const txt = num.textContent;
    animateCounter(num, txt.replace('+', ''), txt.includes('+') ? '+' : '');
  });
}
