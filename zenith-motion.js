/* ==========================================================================
   Zenith Growth — Lightweight Motion Runtime
   Handles scroll-reveal choreography & card cursor spotlight
   ========================================================================== */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const revealTargets = document.querySelectorAll(
    '.platform-card, .tool-card, .feature-card, .bento-card, .faq-item, .zenith-film-showcase, .showcase-title'
  );

  if (revealTargets.length > 0 && 'IntersectionObserver' in window) {
    revealTargets.forEach((el, idx) => {
      el.classList.add('z-reveal');
      el.style.setProperty('--z-delay', `${(idx % 4) * 65}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('z-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }

  // Subtle radial spotlight tracking on interactive cards
  const spotlightCards = document.querySelectorAll('.platform-card, .tool-card, .feature-card');
  spotlightCards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mouse-x', `${x}%`);
      card.style.setProperty('--mouse-y', `${y}%`);
    });
  });
})();
