/**
 * Shared content types. `site.ts` is checked against these so a typo
 * in the content file shows up as an error instead of a broken page.
 */

/**
 * Icon name as `set:icon` — sets: lucide (UI), ri (Remix, brands), si (Simple Icons, logos),
 * brand (extra logos kept in src/icons/brand.json).
 */
export type IconName = `${'lucide' | 'ri' | 'si' | 'brand'}:${string}`;

export interface NavLink {
  label: string;
  href: `#${string}`;
}

export interface CTA {
  label: string;
  href: string;
  variant?: 'primary' | 'ghost';
  icon?: IconName;
  /** Opens in a new tab. */
  external?: boolean;
}

/** One line of a big headline. `accent` renders it in the italic serif glow style. */
export interface HeadlineLine {
  text: string;
  accent?: boolean;
}

export interface SectionIntro {
  /** Small label above the title, e.g. "About me". */
  kicker: string;
  /** Big title. Wrap a word in *asterisks* to give it the italic accent style. */
  title: string;
  intro?: string;
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
  /** Pad to two digits (2 → "02"). */
  pad?: boolean;
}

/** Small labelled link, e.g. Instagram under the About text. */
export interface AboutLink {
  label: string;
  value: string;
  href: string;
  icon: IconName;
}

export interface ExperienceItem {
  period: string;
  title: string;
  text: string;
  current?: boolean;
}

export interface Skill {
  title: string;
  text: string;
  icon: IconName;
}

export interface Tool {
  name: string;
  use: string;
  /** Brand logo. Leave out to show `initials` instead. */
  icon?: IconName;
  initials: string;
}

export interface Video {
  title: string;
  /** Label shown on the card. */
  category: string;
  /** Filter group the card belongs to (cards with the same value share a filter button). */
  filter?: string;
  /** e.g. "0:45" — optional. */
  duration?: string;
  /** Vertical (9:16) thumbnail. */
  thumb: string;
  /** Video file (mp4). */
  src: string;
  /** Short silent clip that plays while the card is hovered (optional). */
  preview?: string;
  /** 'landscape' opens the player in 16:9. Default: 'vertical'. */
  format?: 'vertical' | 'landscape';
  /** Player poster image; defaults to `thumb`. Use a 16:9 image for landscape videos. */
  poster?: string;
}

export interface Step {
  title: string;
  text: string;
  icon: IconName;
}

export interface Channel {
  label: string;
  value: string;
  href: string;
  icon: IconName;
  /** Text copied by the "Copy" button. Leave out to hide the button. */
  copy?: string;
  /** Label of the link button, e.g. "Call now". */
  action: string;
  external?: boolean;
}

export interface Social {
  label: string;
  href: string;
  icon: IconName;
}
