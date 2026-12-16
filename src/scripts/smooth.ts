/**
 * Smooth scrolling (Lenis) + in-page anchor handling.
 * Falls back to native scrolling when the user prefers reduced motion.
 */
import Lenis from 'lenis';

let lenis: Lenis | null = null;
let reduced = false;

export const getLenis = () => lenis;

/** Pause / resume page scrolling (used by the menu and lightbox). */
export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop();
  else lenis?.start();
}

export function scrollToTarget(target: HTMLElement | number) {
  const easing = (t: number) => 1 - Math.pow(1 - t, 4);
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.4, easing });
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' });
  } else {
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }
}

export function initSmoothScroll(reduceMotion: boolean) {
  reduced = reduceMotion;
  if (!reduceMotion) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true, autoRaf: true });
  }

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;

    const hash = link.getAttribute('href') ?? '';
    const toTop = hash === '#' || hash === '#home';
    const target = toTop ? null : document.querySelector<HTMLElement>(hash);
    if (!toTop && !target) return;

    event.preventDefault();
    scrollToTarget(target ?? 0);
    history.replaceState(null, '', toTop ? location.pathname : hash);

    // Move keyboard focus to the destination without jumping.
    const focusEl = target ?? document.getElementById('main');
    if (focusEl) {
      if (!focusEl.hasAttribute('tabindex')) focusEl.setAttribute('tabindex', '-1');
      focusEl.focus({ preventScroll: true });
    }
  });
}
