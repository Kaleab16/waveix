// ── CUSTOM CURSOR ──────────────────────────────────────────
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
});

function animCursor() {
  // Dot snaps instantly to mouse
  cursor.style.transform = `translate(${mx - 4}px, ${my - 4}px)`;

  // Ring lags behind with lerp (linear interpolation)
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;

  requestAnimationFrame(animCursor);
}
animCursor();


// ── SCROLL REVEAL ──────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');

const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => obs.observe(el));


// ── SKILL BAR ANIMATIONS ───────────────────────────────────
const bars = document.querySelectorAll('.skill-bar-fill');

const barObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const target = e.target;
      const w = target.getAttribute('data-width');
      setTimeout(() => { target.style.width = w + '%'; }, 200);
      barObs.unobserve(target); // fire once only
    }
  });
}, { threshold: 0.5 });

bars.forEach(b => barObs.observe(b));


// ── NAV SHRINK ON SCROLL ───────────────────────────────────
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.style.padding = '1rem 4rem';
  } else {
    nav.style.padding = '1.5rem 4rem';
  }
});