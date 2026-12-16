/**
 * Micro-interactions: scroll progress, hero parallax & pointer glow,
 * card spotlights, magnetic buttons, live local time, copy-to-clipboard
 * with toast, back-to-top, current year.
 */
import { scrollToTarget } from './smooth';

export function initInteractions(reduceMotion: boolean) {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Scroll progress + hero parallax (one rAF per frame) ---------- */
  const progress = document.querySelector<HTMLElement>('[data-progress]');
  const parallax = reduceMotion ? [] : [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
  let ticking = false;
  const onFrame = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const y = window.scrollY;
    progress?.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : '0');
    if (y < window.innerHeight * 1.2) {
      parallax.forEach((el) => el.style.setProperty('--py', `${(y * Number(el.dataset.parallax || 0)).toFixed(1)}px`));
    }
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onFrame);
      }
    },
    { passive: true },
  );
  onFrame();

  /* ---------- Pointer effects (desktop only) ---------- */
  if (finePointer) {
    // Card spotlight: light + border glow follow the cursor.
    document.addEventListener(
      'pointermove',
      (e) => {
        const card = (e.target as HTMLElement).closest?.<HTMLElement>('.spot');
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      },
      { passive: true },
    );

    if (!reduceMotion) {
      // Magnetic buttons.
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty('--tx', `${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px`);
          el.style.setProperty('--ty', `${((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1)}px`);
        });
        el.addEventListener('pointerleave', () => {
          el.style.setProperty('--tx', '0px');
          el.style.setProperty('--ty', '0px');
        });
      });

      // Hero lamp glow drifts toward the pointer.
      const hero = document.getElementById('home');
      const glow = document.querySelector<HTMLElement>('[data-hero-glow]');
      if (hero && glow) {
        hero.addEventListener('pointermove', (e) => {
          const r = hero.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.66;
          const y = (e.clientY - r.top) / r.height - 0.62;
          glow.style.setProperty('--gx', `${(x * 220).toFixed(0)}px`);
          glow.style.setProperty('--gy', `${(y * 140).toFixed(0)}px`);
        });
        hero.addEventListener('pointerleave', () => {
          glow.style.setProperty('--gx', '0px');
          glow.style.setProperty('--gy', '0px');
        });
      }
    }
  }

  /* ---------- Live local time ---------- */
  document.querySelectorAll<HTMLElement>('[data-local-time]').forEach((el) => {
    try {
      const fmt = new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        timeZone: el.dataset.tz,
      });
      const label = el.dataset.tzLabel ?? '';
      const update = () => {
        el.textContent = `${fmt.format(new Date())} ${label}`.trim();
      };
      update();
      window.setInterval(update, 30_000);
    } catch {
      /* unknown time zone — keep server text */
    }
  });

  /* ---------- Current year ---------- */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Copy to clipboard + toast ---------- */
  const toast = document.querySelector<HTMLElement>('[data-toast]');
  let toastTimer = 0;
  const showToast = (message: string) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
  };
  const legacyCopy = (text: string) => {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  };
  document.addEventListener('click', async (e) => {
    const button = (e.target as HTMLElement).closest<HTMLElement>('[data-copy]');
    if (!button) return;
    const text = button.dataset.copy ?? '';
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      ok = legacyCopy(text);
    }
    showToast(ok ? (button.dataset.copyLabel ?? 'Copied') : `Copy failed — ${text}`);
  });

  /* ---------- Back to top ---------- */
  document.querySelectorAll('[data-back-to-top]').forEach((b) =>
    b.addEventListener('click', () => {
      scrollToTarget(0);
      document.getElementById('main')?.focus({ preventScroll: true });
    }),
  );
}
