/* ═══════════════════════════════════════════════════════════
   home.js — Comportamiento exclusivo del Home
   Incluye: smooth scroll para anclas internas
═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* Smooth scroll — cierra el menú mobile si está abierto */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      const target = id === '#' ? document.body : document.querySelector(id);
      if (target) {
        e.preventDefault();
        /* Close mobile nav if open */
        const hamBtn = document.getElementById('ham-btn');
        const mobNav = document.getElementById('mob-nav');
        if (hamBtn && mobNav) {
          hamBtn.classList.remove('open');
          mobNav.classList.remove('open');
          hamBtn.setAttribute('aria-expanded', 'false');
          mobNav.setAttribute('aria-hidden', 'true');
        }
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
