const siteSidebar = document.querySelector('#site-sidebar');
const menuToggleButtons = [...document.querySelectorAll('.menu-toggle')];

function setMobileMenuOpen(open) {
  document.body.classList.toggle('mobile-menu-open', open);
  menuToggleButtons.forEach((button) => {
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  });
}

menuToggleButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setMobileMenuOpen(!document.body.classList.contains('mobile-menu-open'));
  });
});

siteSidebar?.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link) return;

  const href = link.getAttribute('href');
  const isDetailRoute = document.body.classList.contains('detail-open');
  setMobileMenuOpen(false);

  if (isDetailRoute && href?.startsWith('#')) {
    event.preventDefault();
    window.location.assign(`${window.location.pathname}${href}`);
  }
});

document.addEventListener('click', (event) => {
  if (!document.body.classList.contains('mobile-menu-open')) return;
  if (siteSidebar?.contains(event.target) || event.target.closest('.menu-toggle')) return;
  setMobileMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !document.body.classList.contains('mobile-menu-open')) return;
  setMobileMenuOpen(false);
  menuToggleButtons.find((button) => button.getClientRects().length)?.focus();
});

window.matchMedia('(min-width: 681px)').addEventListener('change', (event) => {
  if (event.matches) setMobileMenuOpen(false);
});
