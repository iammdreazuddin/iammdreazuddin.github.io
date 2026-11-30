const filters = document.querySelector('.filters');
const entries = [...document.querySelectorAll('.work-list [data-category]')];
const status = document.querySelector('#filter-status');

filters.hidden = false;
filters.addEventListener('click', event => {
  const selected = event.target.closest('[data-filter]');
  if (!selected) return;
  filters.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', String(button === selected));
  });
  entries.forEach(entry => {
    entry.hidden = selected.dataset.filter !== 'All'
      && entry.dataset.category !== selected.dataset.filter;
  });
  status.textContent = entries.filter(entry => !entry.hidden).length + ' projects shown.';
});

const navigation = [...document.querySelectorAll('nav a')];
const header = document.querySelector('.header');
let frame = 0;

function highlight(link) {
  navigation.forEach(item => {
    if (item === link) item.setAttribute('aria-current', 'location');
    else item.removeAttribute('aria-current');
  });
}

function highlightFromScroll() {
  frame = 0;
  const readingLine = header.getBoundingClientRect().bottom + 100;
  const active = navigation.find(link => {
    const section = document.querySelector(link.hash);
    const bounds = section.getBoundingClientRect();
    return bounds.top <= readingLine && bounds.bottom > readingLine;
  });
  highlight(active);
}

window.addEventListener('scroll', () => {
  if (!frame) frame = requestAnimationFrame(highlightFromScroll);
}, { passive: true });
window.addEventListener('resize', highlightFromScroll);
window.addEventListener('pageshow', highlightFromScroll);
window.addEventListener('hashchange', highlightFromScroll);
highlightFromScroll();
