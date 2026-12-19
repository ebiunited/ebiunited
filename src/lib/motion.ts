/**
 * Motion system.
 *
 * Principle: motion serves reading. Every element animates once on entry and
 * never again; only the identity thread and the image drift are scroll-linked,
 * and the clients band is the single continuous loop. Nothing that the eye is
 * reading moves after it has settled, and with prefers-reduced-motion (or if
 * this module never runs) every element sits in its final state.
 */
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const ENTER = 0.6; // content entrances, seconds
const REVEAL = 0.9; // image reveals, seconds

export function initMotion(): void {
  if (typeof window === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // 1. Hero, on load: eyebrow, the headline lines out of one mask, lede and
    //    buttons, then the image band from its cut corner.
    const hero = document.querySelector('.hero');
    if (hero) {
      const tl = gsap.timeline({ defaults: { ease: EASE, duration: ENTER } });
      const eyebrow = hero.querySelector('.eyebrow');
      const lines = hero.querySelectorAll('h1 .l > span');
      const lede = hero.querySelector('.hero-lede');
      const actions = hero.querySelector('.hero-actions');
      const band = hero.querySelector('.frame');

      if (eyebrow) tl.from(eyebrow, { autoAlpha: 0, y: 10 }, 0);
      if (lines.length) {
        tl.fromTo(lines, { yPercent: 108, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, stagger: 0.08, duration: 0.75, clearProps: 'transform,opacity,visibility' }, 0.08);
      }
      if (lede) tl.from(lede, { autoAlpha: 0, y: 12 }, 0.36);
      if (actions) tl.from(actions, { autoAlpha: 0, y: 12 }, 0.46);
      if (band) tl.from(band, { autoAlpha: 0, y: 24, duration: REVEAL }, 0.5);

      // The hero image drifts inside its own mask on scroll: never the text.
      const heroImg = hero.querySelector('.frame-img');
      if (heroImg) {
        gsap.fromTo(heroImg, { yPercent: -2.2 }, {
          yPercent: 2.2,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
        });
      }
    }

    // 2. The identity thread: one hairline on the mark's 46.7 degree diagonal,
    //    continuous from the top of the page to the bottom, scroll-linked.
    const thread = document.querySelector('.identity-thread');
    if (thread) {
      gsap.fromTo(thread, { scaleY: 0.04, transformOrigin: 'top center' }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.4 },
      });
    }

    // 3. Framed images: the cut corner closes and the image settles from 104%.
    ScrollTrigger.batch('.frame-plate--filled', {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => {
        batch.forEach((plate) => {
          const img = plate.querySelector('.frame-img');
          // Never touch clip-path here: the plate's chamfer is the design, and an
          // inline inset() would square the photograph off.
          if (img) {
            gsap.fromTo(img, { scale: 1.04 }, { scale: 1, duration: REVEAL, ease: EASE, clearProps: 'transform' });
          }
          gsap.fromTo(plate, { autoAlpha: 0.001 }, { autoAlpha: 1, duration: REVEAL * 0.6, ease: EASE, clearProps: 'opacity,visibility' });
        });
      },
    });

    // 4. Sector numbers rise in sequence; headings rise line by line.
    ScrollTrigger.batch('.sector-n', {
      start: 'top 92%',
      once: true,
      onEnter: (batch) => gsap.from(batch, { y: 8, autoAlpha: 0, stagger: 0.06, duration: 0.45, ease: EASE }),
    });
    ScrollTrigger.batch('.section h2, .sectors-head .sectors-intro', {
      start: 'top 92%',
      once: true,
      onEnter: (batch) => gsap.from(batch, { y: 14, autoAlpha: 0, stagger: 0.07, duration: ENTER, ease: EASE, clearProps: 'all' }),
    });

    // 5. Depth: images at 0.92, the diagonal rules at 0.95, text stays put.
    gsap.utils.toArray<HTMLElement>('.hero-geo .g1, .hero-geo .g2').forEach((rule) => {
      gsap.to(rule, {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });
    });

    // 6. The Rehladone phone settles from two degrees, once.
    const platform = document.querySelector('.platform');
    const mock = platform?.querySelector('.frame-img, .frame-plate');
    if (mock) {
      gsap.from(mock, {
        rotate: -2,
        duration: REVEAL,
        ease: EASE,
        clearProps: 'transform',
        scrollTrigger: { trigger: platform, start: 'top 80%', once: true },
      });
    }
  });

  // Belt and braces: if anything above threw, nothing stays hidden.
  window.addEventListener('error', () => {
    document.querySelectorAll<HTMLElement>('[data-motion-hidden]').forEach((el) => {
      el.style.visibility = 'visible';
      el.style.opacity = '1';
    });
  });
}
