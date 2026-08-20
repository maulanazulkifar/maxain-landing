/* ==========================================================================
   INTERSECTION OBSERVER UTILITY
   Smooth reveal animations on scroll
   ========================================================================== */

export function setupScrollObserver(selector = '.reveal-on-scroll', options = {}) {
  const defaultOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1,
    ...options
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, defaultOptions);

  document.querySelectorAll(selector).forEach((el) => {
    observer.observe(el);
  });

  return observer;
}
