import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins safely
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Check if user prefers reduced motion
 */
export const isReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Standard subtle easing and timings
 */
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
 * Attach ScrollTrigger reveals to cards and sections within a container
 */
export const initScrollReveals = (scopeRef) => {
  if (!scopeRef || isReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    // Reveal section headers
    const headers = scopeRef.querySelectorAll('.section-header');
    headers.forEach(header => {
      gsap.fromTo(
        header,
        { opacity: 0, y: ANIM_CONFIG.subtleY },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: ANIM_CONFIG.ease,
          scrollTrigger: {
            trigger: header,
            start: 'top 88%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    // Reveal card grids in staggered batches
    const cardGrids = scopeRef.querySelectorAll(
      '.grid-2, .grid-3, .grid-4, .counter-grid, .how-it-works-grid, .media-grid, .service-packages-grid, .materials-features-grid, .samagri-grid, .highlights-grid, .sitemap-grid'
    );
    cardGrids.forEach(grid => {
      const cards = Array.from(grid.children);
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: ANIM_CONFIG.subtleY },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: ANIM_CONFIG.stagger,
            ease: ANIM_CONFIG.ease,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: grid,
              start: 'top 86%',
              toggleActions: 'play none none none'
            }
          }
        );
      }
    });

    // Standalone cards not already part of a recognized grid
    const standaloneCards = scopeRef.querySelectorAll(
      '.card-premium:not(.grid-2 > *):not(.grid-3 > *):not(.grid-4 > *):not(.counter-grid > *):not(.how-it-works-grid > *):not(.media-grid > *):not(.service-packages-grid > *)'
    );
    standaloneCards.forEach(card => {
      gsap.fromTo(
        card,
        { opacity: 0, y: ANIM_CONFIG.subtleY },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: ANIM_CONFIG.ease,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    // Gentle reveal for content images (excluding navbar logo)
    const contentImages = scopeRef.querySelectorAll('img:not(.vp-brand-logo-img)');
    contentImages.forEach(img => {
      // If image is inside an already-animated card, skip duplicate trigger
      if (img.closest('.card-premium')) return;
      gsap.fromTo(
        img,
        { opacity: 0.2 },
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: img,
            start: 'top 90%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }, scopeRef);

  return () => ctx.revert();
};

/**
 * Animate Booking Modal opening
 */
export const animateModalOpen = (backdropEl, modalEl) => {
  if (isReducedMotion()) return null;
  if (!backdropEl || !modalEl) return null;

  const tl = gsap.timeline();

  tl.fromTo(
    backdropEl,
    { opacity: 0 },
    { opacity: 1, duration: 0.28, ease: 'power2.out' }
  );

  tl.fromTo(
    modalEl,
    { opacity: 0, scale: 0.96, y: 16 },
    { opacity: 1, scale: 1, y: 0, duration: 0.32, ease: 'power2.out', clearProps: 'transform' },
    0.05
  );

  return tl;
};
