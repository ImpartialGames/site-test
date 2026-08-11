// js/main.js — JS vanilla, uniquement si nécessaire (menu burger, smooth scroll)

document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.nav__burger');
  const navList = document.querySelector('.nav__list');

  if (!burger || !navList) return;

  const closeMenu = () => {
    navList.classList.remove('nav__list--open');
    burger.classList.remove('nav__burger--open');
    burger.setAttribute('aria-expanded', 'false');
  };

  burger.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('nav__list--open');
    burger.classList.toggle('nav__burger--open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
  });

  navList.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
});
