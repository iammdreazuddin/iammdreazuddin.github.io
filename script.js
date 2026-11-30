const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
const mobile = window.matchMedia('(max-width: 760px)');
function syncMenu() {
  menu.hidden = !mobile.matches;
  menu.setAttribute('aria-expanded', 'false');
  nav.hidden = mobile.matches;
}
syncMenu();
mobile.addEventListener('change', syncMenu);
menu.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(expanded));
  nav.hidden = !expanded;
});
nav.addEventListener('click', event => {
  if (mobile.matches && event.target.closest('a')) syncMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
    syncMenu();
    menu.focus();
  }
});
const filters = [...document.querySelectorAll('[data-filter]')];
const projects = [...document.querySelectorAll('#projects [data-category]')];
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
  projects.forEach(project => project.hidden = button.dataset.filter !== 'all' && project.dataset.category !== button.dataset.filter);
  document.querySelector('#project-count').textContent = `${projects.filter(project => !project.hidden).length} projects shown`;
}));

const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
const pageSections = [...document.querySelectorAll('.content-wrap > section[id]')];
let currentSection;

function highlightSection(section) {
  if (section === currentSection) return;
  currentSection?.classList.remove('is-current');
  currentSection = section;
  currentSection?.classList.add('is-current');
  navLinks.forEach(link => {
    if (section && link.hash === '#' + section.id) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function highlightFromScroll() {
  const readingLine = document.querySelector('.site-header').getBoundingClientRect().bottom
    + Math.min(160, window.innerHeight * .22);
  const section = pageSections.find(item => {
    const bounds = item.getBoundingClientRect();
    return bounds.top <= readingLine && bounds.bottom > readingLine;
  });
  highlightSection(section);
}

let scrollFrame;
window.addEventListener('scroll', () => {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = undefined;
    highlightFromScroll();
  });
}, { passive: true });
window.addEventListener('resize', highlightFromScroll);
window.addEventListener('pageshow', highlightFromScroll);
nav.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link) highlightSection(document.getElementById(link.hash.slice(1)));
});
window.addEventListener('hashchange', () => {
  const target = pageSections.find(section => '#' + section.id === window.location.hash);
  if (target) highlightSection(target);
  else highlightFromScroll();
});
highlightFromScroll();
