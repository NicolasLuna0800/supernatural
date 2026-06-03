/* ═══════════════════════════════════════════════════════════
   contacto.js — Comportamiento exclusivo de Contacto
   Incluye: validación de formulario y estado de éxito
═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');

  if (!form) return;

  /* ── Form submit ── */
  form.addEventListener('submit', e => {
    e.preventDefault();

    /* Reset errors */
    form.querySelectorAll('[required]').forEach(f => {
      f.style.borderColor = '';
      f.style.boxShadow   = '';
    });

    /* Required field check */
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = 'var(--red-hot)';
        field.style.boxShadow   = '0 0 0 3px rgba(192,57,43,.15)';
        valid = false;
      }
    });

    /* Email format */
    const emailField = document.getElementById('email');
    if (emailField && emailField.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
      emailField.style.borderColor = 'var(--red-hot)';
      emailField.style.boxShadow   = '0 0 0 3px rgba(192,57,43,.15)';
      valid = false;
    }

    if (!valid) return;

    /* Animate and show success */
    const btn = form.querySelector('.btn-submit');
    if (btn) { btn.textContent = 'Enviando...'; btn.disabled = true; }

    setTimeout(() => {
      form.style.display = 'none';
      if (success) success.classList.add('show');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 900);
  });

  /* ── Clear field error on input ── */
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('input', () => {
      field.style.borderColor = '';
      field.style.boxShadow   = '';
    });
  });

});
