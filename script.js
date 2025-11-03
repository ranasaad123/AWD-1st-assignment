
// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;
const stored = localStorage.getItem('theme');
if(stored) document.documentElement.setAttribute('data-theme', stored);

themeToggle.addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? '' : 'dark';
  if(next) document.documentElement.setAttribute('data-theme', next);
  else document.documentElement.removeAttribute('data-theme');
  localStorage.setItem('theme', next);
  themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
});

// Mobile menu
const menuBtn = document.getElementById('menu-btn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  if(nav.style.display === 'flex') { nav.style.display = 'none'; }
  else { nav.style.display = 'flex'; nav.style.flexDirection = 'column'; }
});

// Small accessibility enhancement: focus visible for keyboard users
document.addEventListener('keydown', (e) => {
  if(e.key === 'Tab') document.body.classList.add('show-focus');
});

// Form UI: show simple alert (UI only)
const form = document.querySelector('.contact-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('This contact form is UI-only for the assignment and does not submit data.');
});
