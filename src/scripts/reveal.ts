/**
 * Scroll reveal: adds `.is-in` to [data-reveal] elements as they enter the
 * viewport (styles in base.css), runs number count-ups inside them, and
 * assigns cascade indexes to children of [data-stagger].
 */

function countUp(el: HTMLElement, reduceMotion: boolean) {
  const end = Number(el.dataset.count);
  const pad = Number(el.dataset.pad ?? 0);
  const format = (n: number) => String(Math.round(n)).padStart(pad, '0');
  if (reduceMotion || !Number.isFinite(end)) {
    el.textContent = format(end);
    return;
  }
  const duration = 1600;
  const start = performance.now() + 250;
  el.textContent = format(0);
  const tick = (now: number) => {
    const p = Math.min(Math.max((now - start) / duration, 0), 1);
    el.textContent = format(end * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function initReveal(reduceMotion: boolean) {
  document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
    group.querySelectorAll<HTMLElement>(':scope > [data-reveal]').forEach((el, i) => {
      el.style.setProperty('--i', String(i));
    });
  });

  const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const show = (el: HTMLElement) => {
    el.classList.add('is-in');
    el.querySelectorAll<HTMLElement>('[data-count]').forEach((c) => countUp(c, reduceMotion));
  };

  if (reduceMotion || !('IntersectionObserver' in window)) {
    elements.forEach(show);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        show(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );
  elements.forEach((el) => observer.observe(el));
}
