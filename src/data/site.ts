/* =====================================================================
 *  SITE CONTENT
 *  Everything you read on the portfolio comes from this file.
 *  Edit text, links, videos and images here — no component changes needed.
 *
 *  Text tips:
 *   - Wrap words in *single asterisks*  → italic accent style
 *   - Wrap words in **double asterisks** → bold / highlighted
 * ===================================================================== */

import type {
  CTA,
  Channel,
  ExperienceItem,
  HeadlineLine,
  NavLink,
  SectionIntro,
  Skill,
  Social,
  Stat,
  Step,
  Tool,
  Video,
} from './types';

/* ---------------------------------------------------------------------
 * MEDIA LOCATION
 * Put your images & videos in  /public/media/  (e.g. public/media/work/
 * reel-01.mp4) and reference them with media('work/reel-01.mp4').
 * If you host files elsewhere (e.g. a CDN), set MEDIA_BASE to that URL.
 * ------------------------------------------------------------------- */
export const MEDIA_BASE = '/media';
export const media = (path: string) => `${MEDIA_BASE}/${path}`;

/* ---------------------------------------------------------------------
 * PROFILE
 * ------------------------------------------------------------------- */
/** Mobile number in international format — call, WhatsApp and copy links use it. */
const PHONE = '+918824965313';

export const profile = {
  name: 'Jatin Mali',
  firstName: 'Jatin',
  initials: 'JM',
  role: 'Video Editor',
  /* Address */
  street: 'Hathipol',
  city: 'Udaipur',
  region: 'Rajasthan',
  postalCode: '313001',
  country: 'India',
  countryCode: 'IN',
  /** Full address as shown on the site. */
  address: 'Hathipol, Udaipur, Rajasthan, 313001',
  /** Shown as live local time in the hero. */
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'IST',
  availability: 'Available for freelance',
  /**
   * Your email, e.g. 'name@gmail.com'. Leave empty ('') to hide email
   * everywhere — phone & WhatsApp are then used instead.
   */
  email: '',
  /** Mobile number as displayed. */
  phone: '+91 88249 65313',
  phoneE164: PHONE,
  phoneHref: `tel:${PHONE}`,
  whatsapp: `https://wa.me/${PHONE.replace('+', '')}`,
};

/** Main contact shown in the hero and menu: email if set, otherwise phone. */
export const primaryContact = profile.email
  ? { label: 'Email', value: profile.email, href: `mailto:${profile.email}` }
  : { label: 'Phone', value: profile.phone, href: profile.phoneHref };

/* ---------------------------------------------------------------------
 * SEO & SITE
 * ------------------------------------------------------------------- */
export const site = {
  /** Final public URL of the site (used for canonical link, sitemap, social cards). */
  url: 'https://deepak-mali-portfolio.netlify.app',
  lang: 'en',
  locale: 'en_IN',
  title: `${profile.name} — Video Editor | Reels, Shorts & Promo Videos`,
  description: `Portfolio of ${profile.name}, a freelance video editor from Udaipur, India — scroll-stopping reels, shorts and promotional videos for brands, venues and creators.`,
  /** 1200×630 social preview image (path in /public or full URL). Leave empty for none. */
  ogImage: '',
  themeColor: '#030913',
  keywords: ['video editor', 'reels editor', 'shorts editor', 'promotional videos', 'Udaipur', 'DaVinci Resolve', 'CapCut'],
};

/* ---------------------------------------------------------------------
 * NAVIGATION — `href` must match a section id
 * ------------------------------------------------------------------- */
export const nav: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

/* ---------------------------------------------------------------------
 * HERO
 * ------------------------------------------------------------------- */
export const hero = {
  eyebrow: `${profile.name} — ${profile.role}`,
  headline: [
    { text: 'Cuts that' },
    { text: 'stop the' },
    { text: 'scroll.', accent: true },
  ] satisfies HeadlineLine[],
  intro:
    'I craft reels, shorts and promotional videos for brands, venues and creators — paced for attention, finished with care.',
  ctas: [
    { label: 'View my work', href: '#work', variant: 'primary', icon: 'lucide:play' },
    { label: "Let's talk", href: '#contact', variant: 'ghost', icon: 'lucide:arrow-up-right' },
  ] satisfies CTA[],
  /** Scrolling strip at the bottom of the hero. */
  marquee: [
    'Instagram Reels',
    'YouTube Shorts',
    'Brand Promos',
    'Color Grading',
    'Captions & Motion',
    'Event Films',
    'Hospitality & Real Estate',
  ],
};

/* ---------------------------------------------------------------------
 * ABOUT
 * ------------------------------------------------------------------- */
export const about = {
  heading: {
    kicker: 'About me',
    title: 'Behind the *cut*',
  } satisfies SectionIntro,
  lead: `Hi, I'm ${profile.firstName} — a passionate *video editor* from Udaipur, India, creating engaging and creative video content.`,
  /* Use **bold** to highlight words. */
  paragraphs: [
    'I edit **reels, shorts and promotional videos** for social media — shaping raw footage into clean, fast-paced stories that hold attention from the first second to the last.',
    'Every project gets the same care: a strong hook, tight pacing, clean captions and colour that fits the brand. I keep learning new techniques so each edit is better than the last.',
  ],
  /*
   * Numbers row (optional — hidden while empty). Example:
   *   { value: 50, suffix: '+', label: 'Reels edited' },
   *   { value: 3, label: 'Years editing', pad: true },
   */
  stats: [] as Stat[],
  /*
   * Experience card (optional — hidden while empty). Newest first. Example:
   *   { period: '2024 — Present', title: 'Freelance Video Editor', text: 'One line about it.', current: true },
   */
  experienceTitle: 'Experience',
  experience: [] as ExperienceItem[],
};

/* ---------------------------------------------------------------------
 * SKILLS & TOOLS
 * ------------------------------------------------------------------- */
export const skills = {
  heading: {
    kicker: 'Skills & tools',
    title: 'Craft & *tools*',
    intro: 'From raw footage to final export — story, pacing, sound and colour, handled end to end.',
  } satisfies SectionIntro,
  primary: [
    {
      title: 'Video Editing',
      text: 'Story-first cuts with clean pacing, rhythm and sound design.',
      icon: 'lucide:clapperboard',
    },
    {
      title: 'Reels & Shorts',
      text: 'Hook-driven vertical edits built to hold attention on Instagram and YouTube.',
      icon: 'lucide:smartphone',
    },
    {
      title: 'Promotional Videos',
      text: 'Brand, venue and product promos that sell the feeling, not just the features.',
      icon: 'lucide:megaphone',
    },
    {
      title: 'Social Media Content',
      text: 'Consistent, on-brand edits sized and paced for every platform.',
      icon: 'lucide:share-2',
    },
  ] satisfies Skill[],
  toolsTitle: 'Tools & software',
  tools: [
    { name: 'DaVinci Resolve', use: 'Editing, color grading & finishing', icon: 'si:davinciresolve', initials: 'DR' },
    { name: 'CapCut', use: 'Fast-paced reels, captions & effects', initials: 'CC' },
  ] satisfies Tool[],
  alsoTitle: 'Also familiar with',
  also: ['Canva', 'Social Media Management'],
};

/* ---------------------------------------------------------------------
 * WORK — your videos. Order here = order on the page.
 *
 * HOW TO ADD A VIDEO
 *  1. Put the original file in the project folder and add a line for it
 *     in tools/prepare-videos.ps1, then run:
 *        powershell -File tools/prepare-videos.ps1
 *     It writes the web video, thumbnail and hover preview to public/media/work/.
 *  2. Add one line to `videos` below, using the same slug, e.g.
 *
 *     { title: 'Cafe Launch', category: 'Promo', filter: 'Brands', duration: '0:45', ...clip('cafe-launch') },
 *
 *  - category: small label on the card
 *  - filter (optional): videos sharing the same value get a filter button
 *  - duration (optional): shown on the card
 *  - clip('slug', true) for landscape (16:9) videos
 *
 * While the list is empty, the section shows the "empty" message below.
 * ------------------------------------------------------------------- */

/** File paths for a video prepared by tools/prepare-videos.ps1. */
const clip = (slug: string, landscape = false) => ({
  thumb: media(`work/${slug}.jpg`),
  src: media(`work/${slug}.mp4`),
  preview: media(`work/${slug}-preview.mp4`),
  ...(landscape ? { format: 'landscape' as const, poster: media(`work/${slug}-poster.jpg`) } : {}),
});

const videos: Video[] = [
  { title: 'Jewellery Shoot', category: 'Fashion', filter: 'Fashion', duration: '0:42', ...clip('jewellery-shoot') },
  { title: 'Live Music Night', category: 'Event', filter: 'Events', duration: '0:47', ...clip('live-music-night') },
  { title: 'Architecture of Udaipur', category: 'Travel', filter: 'Travel & Culture', duration: '0:14', ...clip('udaipur-architecture', true) },
  { title: 'Bridal Lehenga Shoot', category: 'Fashion', filter: 'Fashion', duration: '0:15', ...clip('bridal-lehenga-shoot') },
  { title: 'Jungle Theme Birthday', category: 'Event', filter: 'Events', duration: '0:35', ...clip('jungle-theme-birthday') },
  { title: 'City Palace', category: 'Travel', filter: 'Travel & Culture', duration: '0:38', ...clip('city-palace', true) },
  { title: 'Bollywood Night', category: 'Event', filter: 'Events', duration: '0:33', ...clip('bollywood-night') },
  { title: 'Gangaur Festival', category: 'Festival', filter: 'Travel & Culture', duration: '0:30', ...clip('gangaur-festival', true) },
];

export const work = {
  heading: {
    kicker: 'Selected work',
    title: 'Recent *edits*',
    intro: 'Fashion shoots, events and travel films from Udaipur. Hover to preview, tap to play.',
  } satisfies SectionIntro,
  allLabel: 'All',
  note: 'Tap any card to play — use ← → keys or swipe to move between videos.',
  empty: {
    title: 'New work coming soon',
    text: 'A fresh showcase of reels, shorts and promo edits is on its way. In the meantime, feel free to get in touch.',
    cta: { label: "Let's talk", href: '#contact', icon: 'lucide:arrow-up-right' } satisfies CTA,
  },
  videos,
};

/* ---------------------------------------------------------------------
 * PROCESS
 * ------------------------------------------------------------------- */
export const workflow = {
  heading: {
    kicker: 'How I work',
    title: 'From brief to *final cut*',
    intro: 'A simple, transparent workflow so you always know where your video stands.',
  } satisfies SectionIntro,
  steps: [
    { title: 'Brief', text: 'We align on the goal, audience, platform and the feeling the video should leave.', icon: 'lucide:message-square-text' },
    { title: 'Rough cut', text: 'I shape the story — hook, pacing and structure — and share a first draft.', icon: 'lucide:scissors' },
    { title: 'Polish', text: 'Colour, sound, captions and motion details bring the edit to life.', icon: 'lucide:wand-sparkles' },
    { title: 'Deliver', text: 'Final exports sized for every platform, ready to post.', icon: 'lucide:send' },
  ] satisfies Step[],
};

/* ---------------------------------------------------------------------
 * CONTACT
 * ------------------------------------------------------------------- */
export const contact = {
  kicker: 'Contact',
  headline: [
    { text: "Let's make" },
    { text: 'something' },
    { text: 'worth watching.', accent: true },
  ] satisfies HeadlineLine[],
  text: 'Have a reel, promo or campaign in mind? Tell me about it and let’s bring it to life.',
  // Opens email when profile.email is set, otherwise WhatsApp.
  cta: (profile.email
    ? { label: 'Start a project', href: `mailto:${profile.email}`, icon: 'lucide:arrow-up-right' }
    : { label: 'Start a project', href: profile.whatsapp, icon: 'lucide:arrow-up-right', external: true }) satisfies CTA,
  channels: [
    { label: 'Phone', value: profile.phone, href: profile.phoneHref, icon: 'lucide:phone', copy: profile.phoneE164, action: 'Call' },
    { label: 'WhatsApp', value: profile.phone, href: profile.whatsapp, icon: 'ri:whatsapp-line', action: 'Message me', external: true },
    // The email card appears automatically once profile.email is filled in.
    ...(profile.email
      ? [{ label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: 'lucide:mail', copy: profile.email, action: 'Write' } satisfies Channel]
      : []),
  ] satisfies Channel[],
  socialsTitle: 'Follow along',
};

/* ---------------------------------------------------------------------
 * SOCIAL LINKS
 * Placeholders — replace each href with your profile URL.
 * Remove a line to hide that icon everywhere.
 * ------------------------------------------------------------------- */
export const socials: Social[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'ri:instagram-line' },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: 'ri:youtube-line' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'ri:linkedin-box-line' },
  { label: 'WhatsApp', href: profile.whatsapp, icon: 'ri:whatsapp-line' },
];

/* ---------------------------------------------------------------------
 * FOOTER
 * ------------------------------------------------------------------- */
export const footer = {
  note: 'Designed for motion. Built for speed.',
};
