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
  AboutLink,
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
  role: 'Cinematographer & Video Editor',
  /** Instagram handle without @ — used in About and the social links. */
  instagram: 'beatking_jatin',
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

const instagramUrl = `https://www.instagram.com/${profile.instagram}/`;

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
  title: `${profile.name} — Cinematographer, Video Creator & Editor | Udaipur`,
  description: `Portfolio of ${profile.name}, a cinematographer, video creator and video editor from Udaipur, India — cinematic shoots, 4K visuals, 120 FPS slow motion and trendy, engaging edits.`,
  /** 1200×630 social preview image (path in /public or full URL). Leave empty for none. */
  ogImage: '',
  themeColor: '#ffffff',
  keywords: ['cinematographer', 'video creator', 'video editor', 'cinematic content creator', 'cinematic reels', '4K video', 'slow motion', 'Udaipur'],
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
  /* One big word on one line (Anton, sized to fill the width). */
  headline: [{ text: 'Portfolio' }] satisfies HeadlineLine[],
  intro:
    'Cinematographer, video creator & editor — cinematic shoots, 4K visuals, 120 FPS slow motion and trendy, engaging edits.',
  ctas: [
    { label: 'View my work', href: '#work', variant: 'primary', icon: 'lucide:play' },
    { label: "Let's talk", href: '#contact', variant: 'ghost', icon: 'lucide:arrow-up-right' },
  ] satisfies CTA[],
  /** Scrolling strip at the bottom of the hero. */
  marquee: [
    'Cinematography',
    'Cinematic Shoots',
    '4K Visuals',
    '120 FPS Slow Motion',
    'Video Editing',
    'Color Grading',
    'Cinematic Reels',
    'Event & Fashion Films',
  ],
};

/* ---------------------------------------------------------------------
 * ABOUT
 * ------------------------------------------------------------------- */
export const about = {
  heading: {
    kicker: 'About me',
    title: 'Behind the *lens*',
  } satisfies SectionIntro,
  lead: "I'm a *Cinematographer, Video Creator & Editor* specializing in cinematic shoots, high-quality **4K visuals**, **120 FPS slow-motion shots**, and trendy, engaging edits. 🎬",
  /* Use **bold** to highlight words. */
  paragraphs: [
    'I love creating visually stunning content that captures attention and tells compelling stories through cinematic visuals and professional editing.',
    "I'd love to work with you and create visually stunning reels that truly stand out.",
    "I'm also open to **barter collaborations** for the right opportunity. 🤝",
    "If you're interested in working together, let's connect and create something amazing! 🚀",
    '**If you wanna know something more about my work, let me know! DM me back.**',
  ],
  /** Link shown under the text. Set to null to hide it. */
  link: { label: 'Instagram', value: `@${profile.instagram}`, href: instagramUrl, icon: 'ri:instagram-line' } as AboutLink | null,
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
    intro: 'From camera to final export — cinematic shooting, 4K visuals, slow motion and editing, handled end to end.',
  } satisfies SectionIntro,
  primary: [
    {
      title: 'Cinematography',
      text: 'Professional cinematic shoots with deliberate framing, light and camera movement.',
      icon: 'lucide:aperture',
    },
    {
      title: 'Video Creation',
      text: 'Reels and films planned, shot and delivered end to end — from idea to post.',
      icon: 'lucide:clapperboard',
    },
    {
      title: 'Video Editing',
      text: 'High-quality, trendy edits with clean pacing, transitions, sound and colour grading.',
      icon: 'lucide:film',
    },
    {
      title: 'Cinematic Content',
      text: '4K visuals and 120 FPS slow-motion shots that make every reel stand out.',
      icon: 'lucide:sparkles',
    },
  ] satisfies Skill[],
  toolsTitle: 'Tools & software',
  tools: [
    { name: 'Adobe Lightroom', use: 'Photo editing & colour looks', icon: 'si:adobelightroom', initials: 'Lr' },
    { name: 'DaVinci Resolve', use: 'Editing, colour grading & finishing', icon: 'si:davinciresolve', initials: 'DR' },
    { name: 'CapCut', use: 'Trendy reels, captions & effects', icon: 'brand:capcut', initials: 'CC' },
    { name: 'Adobe Photoshop', use: 'Thumbnails, retouching & design', icon: 'si:adobephotoshop', initials: 'Ps' },
    { name: 'Canva', use: 'Social posts, covers & quick graphics', icon: 'si:canva', initials: 'Ca' },
  ] satisfies Tool[],
  /* Extra chips card after the tools (optional — hidden while empty). */
  alsoTitle: 'Also familiar with',
  also: [] as string[],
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
  { title: 'City Palace', category: 'Travel', filter: 'Travel & Culture', duration: '0:38', ...clip('city-palace', true) },
  { title: 'Jewellery Shoot', category: 'Fashion', filter: 'Fashion', duration: '0:42', ...clip('jewellery-shoot') },
  { title: 'Sufi Bollywood Live', category: 'Event', filter: 'Events', duration: '0:36', ...clip('sufi-bollywood-live') },
  { title: 'Architecture of Udaipur', category: 'Travel', filter: 'Travel & Culture', duration: '0:14', ...clip('udaipur-architecture', true) },
  { title: 'Bridal Lehenga Shoot', category: 'Fashion', filter: 'Fashion', duration: '0:15', ...clip('bridal-lehenga-shoot') },
  { title: 'Jungle Theme Birthday', category: 'Event', filter: 'Events', duration: '0:35', ...clip('jungle-theme-birthday') },
  { title: 'Bollywood Night', category: 'Event', filter: 'Events', duration: '0:33', ...clip('bollywood-night') },
  { title: 'Gangaur Festival', category: 'Festival', filter: 'Travel & Culture', duration: '0:30', ...clip('gangaur-festival', true) },
  { title: 'Ashok Gandharva Showreel', category: 'Live Music', filter: 'Live Music', duration: '1:01', ...clip('ashok-gandharva-showreel', true) },
  { title: 'Ashok Gandharva Bollywood Live', category: 'Live Music', filter: 'Live Music', duration: '0:43', ...clip('ashok-gandharva-bollywood-live') },
  { title: 'Classic Melodies to Bollywood', category: 'Live Music', filter: 'Live Music', duration: '0:28', ...clip('classic-to-bollywood') },
  { title: 'Sufi Night', category: 'Live Music', filter: 'Live Music', duration: '0:38', ...clip('sufi-night-stage') },
  { title: 'The Bollywood Show', category: 'Live Music', filter: 'Live Music', duration: '0:41', ...clip('the-bollywood-show') },
  { title: 'Sufi Bollywood Night', category: 'Live Music', filter: 'Live Music', duration: '0:36', ...clip('sufi-bollywood-night') },
  { title: 'Royal Garden Concert', category: 'Live Music', filter: 'Live Music', duration: '1:15', ...clip('royal-garden-concert') },
  { title: 'Strings & Soul', category: 'Live Music', filter: 'Live Music', duration: '0:49', ...clip('strings-and-soul') },
];

export const work = {
  heading: {
    kicker: 'Selected work',
    title: 'Recent *films*',
    intro: 'Fashion shoots, events and travel films from Udaipur — shot and edited by me. Hover to preview, tap to play.',
  } satisfies SectionIntro,
  allLabel: 'All',
  note: 'Tap any card to play — use ← → keys or swipe to move between videos.',
  empty: {
    title: 'New work coming soon',
    text: 'A fresh showcase of cinematic shoots and edits is on its way. In the meantime, feel free to get in touch.',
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
    title: 'From shoot to *final cut*',
    intro: 'A simple, transparent workflow — from camera to final edit — so you always know where your video stands.',
  } satisfies SectionIntro,
  steps: [
    { title: 'Brief', text: 'We align on the idea, the look, the platform and the feeling the video should leave.', icon: 'lucide:message-square-text' },
    { title: 'Shoot', text: 'Cinematic shooting in 4K, with 120 FPS slow motion for the moments that matter.', icon: 'lucide:camera' },
    { title: 'Edit', text: 'Trendy, engaging edits — pacing, transitions, sound and colour grading.', icon: 'lucide:scissors' },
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
  text: 'Planning a shoot, a reel or a cinematic film? Tell me about it and let’s create something that stands out.',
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
 * YouTube and LinkedIn are placeholders — replace each href with your profile URL.
 * Remove a line to hide that icon everywhere.
 * ------------------------------------------------------------------- */
export const socials: Social[] = [
  { label: 'Instagram', href: instagramUrl, icon: 'ri:instagram-line' },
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
