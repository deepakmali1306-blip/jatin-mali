/**
 * Navigation: scrolled state, active-section highlighting with a sliding
 * indicator (follows hover too), and the mobile overlay menu.
 */
import { lockScroll } from './smooth';

export function initNav() {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  if (!nav) return;

  /* ---------- Scrolled state ---------- */
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Active section + indicator ---------- */
  const pillLinks = [...nav.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];
  const allLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav-link], [data-menu-link]')];
  const indicator = nav.querySelector<HTMLElement>('[data-nav-indicator]');
  const pillList = nav.querySelector<HTMLElement>('.nav__list');
  let activeId = '';

  const moveIndicator = (link?: HTMLAnchorElement | null) => {
    if (!indicator) return;
    if (!link || link.offsetWidth === 0) {
      indicator.style.opacity = '0';
      return;
    }
    indicator.style.opacity = '1';
    indicator.style.width = `${link.offsetWidth}px`;
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
  };
  const activePillLink = () => pillLinks.find((l) => l.hash === `#${activeId}`);

  const setActive = (id: string) => {
    if (id === activeId) return;
    activeId = id;
    allLinks.forEach((link) => {
      const on = link.hash === `#${id}`;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    moveIndicator(activePillLink());
  };

  // Observe every section that a nav link points to, plus the hero (clears the highlight).
  const ids = ['home', ...pillLinks.map((l) => l.hash.slice(1))];
  const sections = ids.map((id) => document.getElementById(id)).filter((s): s is HTMLElement => Boolean(s));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((s) => observer.observe(s));

  // Hover preview: indicator glides to the hovered link, then returns.
  pillLinks.forEach((link) => link.addEventListener('pointerenter', () => moveIndicator(link)));
  pillList?.addEventListener('pointerleave', () => moveIndicator(activePillLink()));

  const realign = () => moveIndicator(activePillLink());
  window.addEventListener('resize', realign);
  document.fonts?.ready.then(realign);

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  const label = toggle?.querySelector<HTMLElement>('[data-menu-label]');
  if (!toggle || !menu) return;

  const outside = [document.getElementById('main'), document.querySelector<HTMLElement>('footer')];
  let open = false;

  const setOpen = (next: boolean, { restoreFocus = false } = {}) => {
    if (next === open) return;
    open = next;
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = open ? 'Close menu' : 'Open menu';
    document.documentElement.classList.toggle('menu-open', open);
    outside.forEach((el) => el?.toggleAttribute('inert', open));
    lockScroll(open);
    if (open) menu.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    else if (restoreFocus) toggle.focus({ preventScroll: true });
  };

  toggle.addEventListener('click', () => setOpen(!open, { restoreFocus: true }));
  // Close before the smooth-scroll handler (on document) runs.
  menu.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a[href^="#"]')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) setOpen(false, { restoreFocus: true });
  });
  window.matchMedia('(min-width: 900px)').addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });
}
