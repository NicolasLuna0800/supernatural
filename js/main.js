/* ═══════════════════════════════════════════════════════════
   main.js — Comportamiento compartido entre todas las páginas
   Incluye: header shadow scroll, hamburger menu
═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Header shadow on scroll ── */
  const hdr = document.getElementById('site-header');
  if (hdr) {
    window.addEventListener('scroll', () => {
      hdr.style.boxShadow = window.scrollY > 50
        ? '0 4px 40px rgba(0,0,0,.85)'
        : 'none';
    }, { passive: true });
  }

  /* ── Hamburger menu ── */
  const hamBtn = document.getElementById('ham-btn');
  const mobNav = document.getElementById('mob-nav');

  if (hamBtn && mobNav) {
    const openMenu = () => {
      hamBtn.classList.add('open');
      mobNav.classList.add('open');
      hamBtn.setAttribute('aria-expanded', 'true');
      mobNav.setAttribute('aria-hidden', 'false');
    };
    const closeMenu = () => {
      hamBtn.classList.remove('open');
      mobNav.classList.remove('open');
      hamBtn.setAttribute('aria-expanded', 'false');
      mobNav.setAttribute('aria-hidden', 'true');
    };

    hamBtn.addEventListener('click', () => {
      mobNav.classList.contains('open') ? closeMenu() : openMenu();
    });

    /* Close on outside click */
    document.addEventListener('click', e => {
      if (!hdr.contains(e.target) && !mobNav.contains(e.target)) closeMenu();
    });

    /* Close on resize to desktop */
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) closeMenu();
    }, { passive: true });
  }

});
