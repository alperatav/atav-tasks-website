const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');

toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('is-open', !open);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Open navigation');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
document.querySelector('#year').textContent = new Date().getFullYear();

const lunaSection = document.querySelector('#lets-talk');
const lunaLanguages = lunaSection.querySelectorAll('[data-luna]');
lunaLanguages.forEach(button => button.addEventListener('click', () => {
  const lang = button.dataset.luna;
  lunaLanguages.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
  lunaSection.querySelectorAll('[data-copy]').forEach(item => {
    item.hidden = item.dataset.copy !== lang;
  });
}));
