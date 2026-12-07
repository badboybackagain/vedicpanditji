/**
 * Zero-reflow animation helpers using native IntersectionObserver and Web Animations API.
 * Avoids synchronous layout reads (offsetTop/getBoundingClientRect) and eliminates forced reflows.
 */

export const isReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const ANIM_CONFIG = {
  duration: 0.5,
  fastDuration: 0.3,
  stagger: 0.08,
  subtleY: 18,
  smallY: 12,
  ease: 'power2.out',
  smoothEase: 'power3.out'
};

/**
 * Above-the-fold page, navbar, and hero entrance animations are intentionally no-ops
 * so SSR-rendered HTML matches React mount with zero layout shift (CLS = 0) and instant LCP.
 */
export const animatePageEntrance = () => null;

export const animateNavbarEntrance = () => null;

export const animateHeroSection = () => null;

/**
 * Attach zero-reflow IntersectionObserver reveals to below-the-fold sections and cards.
 */
export const initScrollReveals = (scopeRef) => {
  if (!scopeRef || isReducedMotion() || typeof IntersectionObserver === 'undefined') {
    return () => {};
  }

  const targets = scopeRef.querySelectorAll(
    '.section-header, .grid-2 > *, .grid-3 > *, .grid-4 > *, .counter-grid > *, .how-it-works-grid > *, .media-grid > *, .service-packages-grid > *, .materials-features-grid > *, .samagri-grid > *, .highlights-grid > *, .sitemap-grid > *, .card-premium'
  );

  if (!targets || targets.length === 0) return () => {};

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        observer.unobserve(el);

        if (typeof el.animate === 'function') {
          el.animate(
            [
              { opacity: 0.85, transform: 'translateY(10px)' },
              { opacity: 1, transform: 'translateY(0)' }
            ],
            { duration: 360, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          );
        }
      }
    },
    { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
  );

  targets.forEach((el) => observer.observe(el));

  return () => observer.disconnect();
};

/**
 * Animate Booking Modal opening using native Web Animations API (zero forced reflow).
 */
export const animateModalOpen = (backdropEl, modalEl) => {
  if (isReducedMotion() || !backdropEl || !modalEl) return null;

  try {
    if (typeof backdropEl.animate === 'function') {
      backdropEl.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 240,
        easing: 'ease-out'
      });
    }
    if (typeof modalEl.animate === 'function') {
      modalEl.animate(
        [
          { opacity: 0, transform: 'translateY(14px) scale(0.97)' },
          { opacity: 1, transform: 'translateY(0) scale(1)' }
        ],
        { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
    }
  } catch {
    // Safe fallback when Web Animations API is unavailable
  }

  return null;
};
