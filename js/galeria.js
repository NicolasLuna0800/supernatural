/* ═══════════════════════════════════════════════════════════
   galeria.js — Comportamiento exclusivo de Galería
   Incluye: scroll-reveal, filtro por categoría, lightbox
═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  /* ── Activate filter from URL hash (e.g. galeria.html#personajes) ── */
  const hashFilter = window.location.hash.replace('#', '');
  if (hashFilter && ['personajes', 'criaturas', 'momentos'].includes(hashFilter)) {
    const hashBtn = document.querySelector(`.filter-btn[data-filter="${hashFilter}"]`);
    if (hashBtn) hashBtn.click();
  }


  const galleryItems = document.querySelectorAll('.gallery-item');
  const filterBtns   = document.querySelectorAll('.filter-btn');
  const countEl      = document.getElementById('visible-count');

  /* ── Scroll-reveal (IntersectionObserver) ── */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 55);
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06 });

  galleryItems.forEach(el => revealObs.observe(el));

  /* ── Filter system ── */
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      let count = 0;
      galleryItems.forEach(item => {
        const match = filter === 'all' || item.dataset.cat === filter;
        if (match) {
          item.classList.remove('hidden', 'visible');
          count++;
          setTimeout(() => item.classList.add('visible'), 80);
        } else {
          item.classList.add('hidden');
        }
      });
      if (countEl) countEl.textContent = count;
    });
  });

  /* ── Lightbox ── */
  const lightbox = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lb-img');
  const lbCat    = document.getElementById('lb-cat');
  const lbTitle  = document.getElementById('lb-title');
  const lbCnt    = document.getElementById('lb-counter');
  const lbClose  = document.getElementById('lb-close');
  const lbPrev   = document.getElementById('lb-prev');
  const lbNext   = document.getElementById('lb-next');

  if (!lightbox) return;

  let activeItems = [];
  let currentIdx  = 0;

  const getActiveItems = () => Array.from(galleryItems).filter(el => !el.classList.contains('hidden'));

  /* Per-image size classes for lightbox (desktop only) */
  const wideBoost = new Set([
    'img/personajes/familiaWinchester.jpg',
    'img/personajes/joElenSamDean.jfif',
    'img/personajes/portada02.webp',
    'img/criaturas/brujas.jpg',
    'img/momentos/momento02.jpg',
    'img/momentos/momento03.webp',
  ]);
  const tallBoost = new Set([
    'img/personajes/samDean01.webp',
    'img/personajes/sanDeam02.jpg',
    'img/personajes/Dean01.webp',
    'img/personajes/castiel01.webp',
    'img/personajes/castiel02.jpg',
    'img/personajes/gabriel01.webp',
    'img/personajes/miguel01.jfif',
    'img/personajes/raphael01.webp',
    'img/personajes/ruffus01.webp',
    'img/criaturas/vampiro.webp',
    'img/criaturas/hombreLobo.webp',
    'img/criaturas/anticristo.jfif',
    'img/criaturas/fenix.webp',
    'img/criaturas/skinwalker.jpg',
    'img/criaturas/duende.jpg',
    'img/momentos/momento01.jfif',
    'img/momentos/momento09.png',
    'img/momentos/momento05.webp',
    'img/momentos/momento08.jfif',
    'img/momentos/momento10.jpg',
  ]);
  const smallNudge = new Set([
    'img/criaturas/dios.webp',
    'img/criaturas/sirena.jpg',
    'img/criaturas/cambiaformas.jpg',
    'img/momentos/momento06.jpg',
    'img/momentos/momento07.jpg',
    'img/personajes/portada01.JPG',
  ]);

  function updateLightbox() {
    const item = activeItems[currentIdx];
    const src  = item.dataset.img;
    lbImg.src           = src;
    lbImg.alt           = item.dataset.title;
    lbCat.textContent   = item.querySelector('.item-category').textContent;
    lbTitle.textContent = item.dataset.title;
    lbCnt.textContent   = (currentIdx + 1) + ' / ' + activeItems.length;

    lbImg.classList.remove('lb-wide-boost', 'lb-tall-boost', 'lb-nudge');
    if (window.innerWidth >= 769) {
      if      (wideBoost.has(src))  lbImg.classList.add('lb-wide-boost');
      else if (tallBoost.has(src))  lbImg.classList.add('lb-tall-boost');
      else if (smallNudge.has(src)) lbImg.classList.add('lb-nudge');
    }
  }

  function openLightbox(idx) {
    activeItems = getActiveItems();
    currentIdx  = idx;
    updateLightbox();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  /* Open on card click */
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      activeItems = getActiveItems();
      const idx = activeItems.indexOf(item);
      if (idx !== -1) openLightbox(idx);
    });
  });

  /* Nav buttons */
  lbPrev.addEventListener('click', e => {
    e.stopPropagation();
    currentIdx = (currentIdx - 1 + activeItems.length) % activeItems.length;
    updateLightbox();
  });
  lbNext.addEventListener('click', e => {
    e.stopPropagation();
    currentIdx = (currentIdx + 1) % activeItems.length;
    updateLightbox();
  });

  /* Close */
  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  /* Keyboard */
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  { currentIdx = (currentIdx - 1 + activeItems.length) % activeItems.length; updateLightbox(); }
    if (e.key === 'ArrowRight') { currentIdx = (currentIdx + 1) % activeItems.length; updateLightbox(); }
  });

  /* Touch swipe */
  let touchStartX = 0;
  lbImg.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lbImg.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) {
      currentIdx = dx < 0
        ? (currentIdx + 1) % activeItems.length
        : (currentIdx - 1 + activeItems.length) % activeItems.length;
      updateLightbox();
    }
  });

});
