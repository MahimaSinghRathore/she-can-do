/**
 * SHE CAN FOUNDATION — script.js
 * Handles: sticky nav, mobile menu, scroll reveal,
 *          animated counters, form submission, back-to-top.
 */

/* ── DOM REFS ────────────────────────────────────────────────── */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
const joinForm  = document.getElementById('joinForm');
const successEl = document.getElementById('successMessage');
const backToTop = document.getElementById('backToTop');
const yearEl    = document.getElementById('year');

/* ── CURRENT YEAR ────────────────────────────────────────────── */
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ── STICKY NAVBAR + ACTIVE LINK ─────────────────────────────── */
const sections = document.querySelectorAll('section[id], footer[id]');
const navAnchors = document.querySelectorAll('.nav-link');

function updateNav() {
  const scrollY = window.scrollY;

  // Add .scrolled style after 60px
  navbar.classList.toggle('scrolled', scrollY > 60);

  // Back-to-top visibility
  backToTop.classList.toggle('show', scrollY > 400);

  // Highlight active section
  let current = '';
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop - 110) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

/* ── MOBILE HAMBURGER ────────────────────────────────────────── */
function toggleMenu(open) {
  hamburger.classList.toggle('open', open);
  navLinks.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.contains('open');
  toggleMenu(!isOpen);
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => toggleMenu(false));
});

// Close on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) toggleMenu(false);
});

/* ── SMOOTH SCROLL ───────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 8;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── SCROLL REVEAL ───────────────────────────────────────────── */
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const delay = parseInt(el.dataset.delay || '0', 10);
      setTimeout(() => el.classList.add('visible'), delay);
      revealObserver.unobserve(el);
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── COUNTER ANIMATION ───────────────────────────────────────── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800; // ms
  const start = performance.now();

  function step(now) {
    const elapsed = Math.min((now - start) / duration, 1);
    // Ease out cubic
    const progress = 1 - Math.pow(1 - elapsed, 3);
    el.textContent = Math.floor(progress * target).toLocaleString('en-IN');
    if (elapsed < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString('en-IN');
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.4 }
);

document.querySelectorAll('.impact-counter').forEach(el => counterObserver.observe(el));

/* ── FORM SUBMISSION ─────────────────────────────────────────── */
if (joinForm) {
  joinForm.addEventListener('submit', e => {
    e.preventDefault();

    // Basic validation
    const name    = joinForm.querySelector('#name');
    const email   = joinForm.querySelector('#email');
    const message = joinForm.querySelector('#message');
    let valid = true;

    [name, email, message].forEach(field => {
      field.style.borderColor = '';
      if (!field.value.trim()) {
        field.style.borderColor = '#E8547A';
        valid = false;
      }
    });

    // Email format check
    if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.style.borderColor = '#E8547A';
      valid = false;
    }

    if (!valid) {
      // Shake the button
      const btn = joinForm.querySelector('[type="submit"]');
      btn.style.animation = 'shake .4s ease both';
      setTimeout(() => { btn.style.animation = ''; }, 500);
      return;
    }

    // Show success state
    joinForm.style.animation = 'fadeOut .3s ease forwards';
    setTimeout(() => {
      joinForm.style.display = 'none';
      joinForm.style.animation = '';
      successEl.classList.add('show');
      successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 300);
  });
}

/* ── BACK TO TOP ─────────────────────────────────────────────── */
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── UTILITY KEYFRAMES (injected via JS) ─────────────────────── */
const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%,100% { transform: translateX(0); }
    20%      { transform: translateX(-6px); }
    40%      { transform: translateX(6px); }
    60%      { transform: translateX(-4px); }
    80%      { transform: translateX(4px); }
  }
  @keyframes fadeOut {
    to { opacity: 0; transform: translateY(-8px); }
  }
`;
document.head.appendChild(style);
