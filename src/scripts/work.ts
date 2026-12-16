/**
 * Work section: category filters (with a View Transition where supported)
 * and the video lightbox (keyboard ← → / Esc, swipe on touch).
 */
import { lockScroll } from './smooth';

const pad = (n: number) => String(n).padStart(2, '0');

export function initWork(reduceMotion: boolean) {
  const grid = document.querySelector<HTMLElement>('[data-work-grid]');
  if (!grid) return;

  /* ---------- Filters ---------- */
  const items = [...grid.querySelectorAll<HTMLElement>('.work__item')];
  const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-filter]')];

  const applyFilter = (value: string) => {
    const update = () => {
      items.forEach((item) => {
        item.hidden = !(value === 'all' || item.dataset.group === value);
      });
      buttons.forEach((b) => {
        const on = b.dataset.filter === value;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (!reduceMotion && typeof doc.startViewTransition === 'function') doc.startViewTransition(update);
    else update();
  };
  buttons.forEach((b) => b.addEventListener('click', () => applyFilter(b.dataset.filter ?? 'all')));

  /* ---------- Hover previews (mouse / trackpad only) ---------- */
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canHover && !reduceMotion) {
    grid.querySelectorAll<HTMLButtonElement>('[data-video]').forEach((card) => {
      const clip = card.querySelector<HTMLVideoElement>('[data-preview]');
      if (!clip) return;
      let over = false;
      card.addEventListener('pointerenter', () => {
        over = true;
        if (!clip.src) clip.src = clip.dataset.preview ?? ''; // loads on first hover only
        clip.play().then(
          () => (over ? card.classList.add('is-previewing') : clip.pause()),
          () => {},
        );
      });
      card.addEventListener('pointerleave', () => {
        over = false;
        card.classList.remove('is-previewing');
        clip.pause();
      });
    });
  }

  /* ---------- Lightbox ---------- */
  const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox]');
  const video = dialog?.querySelector<HTMLVideoElement>('[data-lb-video]');
  const title = dialog?.querySelector<HTMLElement>('[data-lb-title]');
  const meta = dialog?.querySelector<HTMLElement>('[data-lb-meta]');
  const stage = dialog?.querySelector<HTMLElement>('[data-lb-stage]');
  const frame = dialog?.querySelector<HTMLElement>('[data-lb-frame]');
  if (!dialog || !video || !title || !meta) return;

  let list: HTMLButtonElement[] = [];
  let index = 0;
  let opener: HTMLElement | null = null;

  const visibleCards = () =>
    [...grid.querySelectorAll<HTMLButtonElement>('[data-video]')].filter((c) => !c.closest('[hidden]'));

  const show = (i: number) => {
    if (!list.length) return;
    index = (i + list.length) % list.length;
    const card = list[index];
    frame?.classList.toggle('is-landscape', card.dataset.format === 'landscape');
    video.src = card.dataset.src ?? '';
    video.poster = card.dataset.poster ?? '';
    title.textContent = card.dataset.title ?? '';
    meta.textContent = `${pad(index + 1)} / ${pad(list.length)} · ${card.dataset.category ?? ''}`;
    video.play().catch(() => {
      /* autoplay can be blocked — controls are visible */
    });
  };

  const open = (card: HTMLButtonElement) => {
    opener = card;
    list = visibleCards();
    dialog.showModal();
    document.documentElement.classList.add('lb-open');
    lockScroll(true);
    show(Math.max(list.indexOf(card), 0));
  };

  const close = () => {
    if (!dialog.open || dialog.classList.contains('is-closing')) return;
    if (reduceMotion) {
      dialog.close();
      return;
    }
    dialog.classList.add('is-closing');
    window.setTimeout(() => {
      dialog.classList.remove('is-closing');
      dialog.close();
    }, 220);
  };

  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    document.documentElement.classList.remove('lb-open');
    lockScroll(false);
    opener?.focus({ preventScroll: true });
  });
  // Esc → animated close instead of the instant default.
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });
  // Click on the empty area around the player closes it.
  dialog.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    if (t === dialog || t === stage) close();
  });

  grid.addEventListener('click', (e) => {
    const card = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-video]');
    if (card) open(card);
  });
  dialog.querySelector('[data-lb-close]')?.addEventListener('click', close);
  dialog.querySelector('[data-lb-prev]')?.addEventListener('click', () => show(index - 1));
  dialog.querySelector('[data-lb-next]')?.addEventListener('click', () => show(index + 1));

  document.addEventListener('keydown', (e) => {
    if (!dialog.open || e.target instanceof HTMLVideoElement) return;
    if (e.key === 'ArrowRight') show(index + 1);
    if (e.key === 'ArrowLeft') show(index - 1);
  });

  // Swipe left / right on touch screens.
  let startX = 0;
  let startY = 0;
  stage?.addEventListener(
    'touchstart',
    (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    },
    { passive: true },
  );
  stage?.addEventListener(
    'touchend',
    (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
    },
    { passive: true },
  );
}
