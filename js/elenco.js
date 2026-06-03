/* ═══════════════════════════════════════════════════════════
   elenco.js — Dropdown de Elenco (desktop + mobile)
   Se carga en todas las páginas que tengan el nav con Elenco.
═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Desktop dropdown (click/touch friendly) ── */
  const dropWrapper = document.querySelector('.nav-dropdown');
  if (dropWrapper) {
    // Click toggle (for touch devices)
    dropWrapper.addEventListener('click', (e) => {
      // If user clicked the link itself and it has href="#", prevent navigation
      const link = e.target.closest('.nav-dropdown > a');
      if (link && link.getAttribute('href') === '#') {
        e.preventDefault();
        dropWrapper.classList.toggle('open');
      }
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!dropWrapper.contains(e.target)) {
        dropWrapper.classList.remove('open');
      }
    });
  }

  /* ── Mobile: Elenco sub-menu toggle ── */
  const mobToggle = document.querySelector('.mob-elenco-toggle');
  const mobSub    = document.querySelector('.mob-sub');
  if (mobToggle && mobSub) {
    // Ensure sub-menu always starts CLOSED regardless of HTML state
    mobSub.classList.remove('open');
    mobToggle.classList.remove('open');

    mobToggle.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation(); // prevent click reaching document handlers
      const isOpen = mobSub.classList.toggle('open');
      mobToggle.classList.toggle('open', isOpen);
    });
  }

});
