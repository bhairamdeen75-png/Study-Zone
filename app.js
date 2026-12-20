(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Show the app download popup once per browser tab session.
  const modal = document.getElementById('download-modal');
  if (modal) {
    const closeButtons = modal.querySelectorAll('[data-close-download]');
    const closeModal = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    };
    closeButtons.forEach(button => button.addEventListener('click', closeModal));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });
    let popupSeen = false;
    try { popupSeen = sessionStorage.getItem('studyzone-download-popup-seen') === '1'; } catch (_) { popupSeen = false; }
    if (!popupSeen) {
      window.setTimeout(() => {
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        try { sessionStorage.setItem('studyzone-download-popup-seen', '1'); } catch (_) { /* Storage may be unavailable; the popup still works. */ }
        const close = modal.querySelector('.download-modal-close');
        if (close) close.focus();
      }, 500);
    }
  }
})();
