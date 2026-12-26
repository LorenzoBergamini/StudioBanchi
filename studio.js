const header = document.querySelector('header');
const menu = document.getElementById('menu');
const toggle = document.querySelector('.toggle');
const links = [...menu.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
const narrow = matchMedia('(max-width: 980px)');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}

function adjustMenu() {
  setMenu(false);
  toggle.hidden = !narrow.matches;
}

header.classList.add('enhanced');
adjustMenu();
narrow.addEventListener('change', adjustMenu);
toggle.addEventListener('click', () => {
  const opening = !menu.classList.contains('open');
  setMenu(opening);
  if (opening) links[0].focus({preventScroll: true});
});

document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

function indicateSection() {
  const threshold = header.offsetHeight + innerHeight * 0.19;
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const current = bottom ? links.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= threshold);
  links.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', indicateSection, {passive: true});
window.addEventListener('resize', indicateSection);
indicateSection();

const booking = document.getElementById('prenota');
const info = document.getElementById('info');
if (booking.showModal) {
  const hours = booking.querySelector('details');
  document.querySelectorAll('[data-book], [data-hours]').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      event.preventDefault();
      hours.open = link.hasAttribute('data-hours');
      booking.showModal();
      booking.scrollTop = 0;
      if (hours.open) hours.querySelector('summary').focus();
    });
  });
  const notes = document.querySelector('[data-info]');
  notes.hidden = false;
  notes.addEventListener('click', () => info.showModal());

  for (const modal of [booking, info]) {
    modal.querySelector('.close').addEventListener('click', () => modal.close());
    modal.addEventListener('click', event => {
      if (event.target !== modal) return;
      const rect = modal.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
    });
  }
}
