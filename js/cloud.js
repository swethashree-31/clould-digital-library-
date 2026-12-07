/* ============================================================
   CLOUD LIBRARY
   Extra JavaScript — Subjects dropdown + small helpers
   (Adds to js/main.js without modifying the original file)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initSubjectsDropdown();
  initSpecializationEditor();
});

/* -------------------------------------------------------
   SUBJECTS DROPDOWN (click / keyboard / outside click)
   Desktop also opens on hover through CSS.
   ------------------------------------------------------- */
function initSubjectsDropdown() {
  const dropdowns = Array.from(document.querySelectorAll('.nav-dropdown'));
  if (!dropdowns.length) return;

  const closeAll = (except) => {
    dropdowns.forEach((dd) => {
      if (dd === except) return;
      dd.classList.remove('open');
      const btn = dd.querySelector('.nav-drop-btn');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  };

  dropdowns.forEach((dd) => {
    const btn = dd.querySelector('.nav-drop-btn');
    if (!btn) return;

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = dd.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      closeAll(dd);
    });

    // Keyboard: open with ArrowDown
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        dd.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        const first = dd.querySelector('.dropdown-menu a');
        if (first) first.focus();
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown')) closeAll(null);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll(null);
  });
}

/* -------------------------------------------------------
   OPTIONAL: editable highlighted text (e.g. chosen
   specialisation on the Careers page) saved to localStorage
   ------------------------------------------------------- */
function initSpecializationEditor() {
  const fields = document.querySelectorAll('[data-key][contenteditable="true"]');
  fields.forEach((field) => {
    const key = field.dataset.key;
    if (!key) return;
    try {
      const saved = localStorage.getItem(`profile_${key}`);
      if (saved) field.textContent = saved;
    } catch (err) { /* storage unavailable */ }

    field.addEventListener('blur', () => {
      try {
        localStorage.setItem(`profile_${key}`, field.textContent.trim());
      } catch (err) { /* storage unavailable */ }
    });

    field.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        field.blur();
      }
    });
  });
}
