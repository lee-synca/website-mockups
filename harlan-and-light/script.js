// Harlan & Light

// PLACEHOLDER: replace with Teresa's real enquiry address before launch.
const ENQUIRY_EMAIL = 'hello@example.com';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 1. The light changes as each section reaches the middle of the screen */
const lightObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) document.body.dataset.light = entry.target.dataset.light;
  });
}, { rootMargin: '-50% 0px -50% 0px' });
document.querySelectorAll('[data-light]:not(body)').forEach((el) => lightObserver.observe(el));

/* 2. Reveals */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    revealObserver.unobserve(entry.target);
  });
}, { rootMargin: '0px 0px -12% 0px' });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* 3. The sun crosses the sky with scroll; prints drift; nav tucks away */
const sun = document.getElementById('sun');
const dayLabel = document.getElementById('dayLabel');
const nav = document.getElementById('nav');
const drifters = [...document.querySelectorAll('[data-drift]')];
const labels = ['First light', 'Morning', 'Midday', 'Afternoon', 'Golden hour', 'Last light'];
let lastY = 0;
let ticking = false;

function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

  sun.setAttribute('cx', (60 - 50 * Math.cos(Math.PI * p)).toFixed(2));
  sun.setAttribute('cy', (60 - 50 * Math.sin(Math.PI * p)).toFixed(2));
  dayLabel.textContent = labels[Math.min(labels.length - 1, Math.floor(p * labels.length))];

  nav.classList.toggle('is-stuck', y > window.innerHeight * 0.6);
  nav.classList.toggle('is-hidden', y > lastY && y > window.innerHeight);
  lastY = y;

  if (!reduceMotion && window.innerWidth > 900) {
    const mid = window.innerHeight / 2;
    drifters.forEach((el) => {
      const r = el.getBoundingClientRect();
      const offset = (r.top + r.height / 2 - mid) * parseFloat(el.dataset.drift);
      el.style.translate = `0 ${offset.toFixed(1)}px`;
    });
  }
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
}, { passive: true });
window.addEventListener('resize', onScroll);
onScroll();

/* 4. Hero: a pool of warm light follows the pointer */
const hero = document.querySelector('.hero');
const heroLight = document.getElementById('heroLight');
if (!reduceMotion) {
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    heroLight.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    heroLight.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  });
}

/* 5. Places: one panel open at a time */
const panels = [...document.querySelectorAll('.panel')];
const openPanel = (panel) => panels.forEach((p) => p.classList.toggle('is-open', p === panel));
const canHover = window.matchMedia('(hover: hover)').matches;
panels.forEach((panel) => {
  panel.addEventListener('pointerenter', () => { if (canHover) openPanel(panel); });
  panel.addEventListener('focus', () => openPanel(panel));
  panel.addEventListener('click', (e) => {
    // On touch, the first tap opens a closed panel; a tap on the open one goes to the form.
    if (!panel.classList.contains('is-open')) { e.preventDefault(); openPanel(panel); return; }
    const radio = document.querySelector(`input[name="place"][value="${panel.dataset.place}"]`);
    if (radio) radio.checked = true;
  });
});

/* 6. Enquiry form: checks the two required fields, then opens the visitor's email app */
const form = document.getElementById('enquiryForm');
const statusEl = document.getElementById('formStatus');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = (data.get('name') || '').trim();
  const email = (data.get('email') || '').trim();
  const nameOk = name.length > 0;
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  form.elements.name.classList.toggle('is-invalid', !nameOk);
  form.elements.email.classList.toggle('is-invalid', !emailOk);
  if (!nameOk || !emailOk) {
    statusEl.textContent = !nameOk ? 'Add your name so Teresa knows who to reply to.' : 'Check your email address so Teresa can reply.';
    (!nameOk ? form.elements.name : form.elements.email).focus();
    return;
  }

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Family: ${data.get('family') || '-'}`,
    `Place: ${data.get('place') || 'Not sure yet'}`,
    `When: ${data.get('when') || '-'}`,
    '',
    data.get('message') || '',
  ];
  const subject = `Session enquiry from ${name}`;
  window.location.href = `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  statusEl.textContent = 'Your email app has opened with your enquiry. Press send there to finish.';
});
