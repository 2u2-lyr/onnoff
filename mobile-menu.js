const menu = document.getElementById('mobile-menu');
const menuToggle = document.getElementById('mobile-menu-open');
const mobileViewport = window.matchMedia('(max-width: 640px)');
let menuClosing = false;

menuToggle.addEventListener('click', () => {
  menu.showModal();
  menuToggle.setAttribute('aria-expanded', 'true');
});
menu.querySelector('form[method="dialog"]').addEventListener('submit', (event) => {
  const slide = menu.getAnimations?.().find((animation) => animation.animationName === 'mobile-menu-slide-in');
  if (!slide) return;

  event.preventDefault();
  if (menuClosing) return;

  menuClosing = true;
  slide.reverse();
  const closeMenu = () => menu.close();
  slide.finished.then(closeMenu, closeMenu);
});
menu.addEventListener('close', () => {
  menuClosing = false;
  menuToggle.setAttribute('aria-expanded', 'false');
});
menu.querySelector('nav').addEventListener('click', (event) => {
  if (event.target.closest('a')) menu.close();
});
mobileViewport.addEventListener('change', ({ matches }) => {
  if (!matches && menu.open) menu.close();
});
