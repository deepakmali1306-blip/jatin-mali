# Jatin Mali — Portfolio

A fast, static portfolio built with [Astro](https://astro.build). Every page is
pre-rendered to plain HTML (good for SEO and loading speed); only a small script
(~10 KB gzipped) adds smooth scrolling, animations and the video player.

Theme: **"Blue Hour"** — colours sampled from the reference photo (sky azure,
lake navy, lamp glow, warm linen). No imagery from the photo is used.

## Quick start

```powershell
npm install        # once
npm run dev        # live preview at http://localhost:4321 (auto-reloads on save)
npm run build      # production build into /dist
npm run preview    # serve the /dist build locally
```

## Where to edit things

| What you want to change | File |
| --- | --- |
| **Any text, links, videos, skills, contact details** | `src/data/site.ts` |
| Colours, fonts, spacing, animation speed (theme) | `src/styles/tokens.css` |
| Global styles, scroll-reveal system, utilities | `src/styles/base.css` |
| Section order / add or remove a section | `src/pages/index.astro` |
| One section's layout & style | `src/components/sections/*.astro` |
| Navigation, footer, intro curtain | `src/components/layout/*.astro` |
| Reusable pieces (Button, Icon, SectionHeader, Marquee) | `src/components/ui/*.astro` |
| Video card & video player | `src/components/work/*.astro` |
| Behaviour (menu, active nav, lightbox, filters, effects) | `src/scripts/*.ts` |
| SEO tags, structured data, fonts | `src/layouts/BaseLayout.astro` |

### Text formatting in `site.ts`
- `*word*` → italic serif accent (the glowing *scroll.* style)
- `**word**` → bold highlight

### Adding your work (videos)
Original camera files stay in the project folder; the site only uses the
compressed copies in `public/media/work/` (needs [ffmpeg](https://ffmpeg.org)).

1. Copy the original into the project folder and add a line for it at the top of
   `tools/prepare-videos.ps1` (file name, slug, thumbnail second, and `rotate`/`crop`
   if it is stored sideways or has black bars). Then run:
   ```powershell
   powershell -File tools/prepare-videos.ps1 -Only my-slug
   ```
   For each video it makes a 720p web copy, a 9:16 thumbnail, a 4-second silent
   hover preview and, for landscape videos, a 16:9 player poster. Leave out
   `-Only` to process every video. Add `copy = $true` to a line whose original is
   already a 720p H.264 MP4 to keep it as is instead of re-encoding.
2. In `src/data/site.ts`, add one line to the `videos` list with the same slug:
   ```ts
   { title: 'Cafe Launch', category: 'Promo', filter: 'Brands', duration: '0:45', ...clip('cafe-launch') },
   ```
   Use `clip('slug', true)` for landscape (16:9) videos. `filter` and `duration` are
   optional; cards sharing a `filter` value get a filter button.

If the list is empty the Work section shows a "New work coming soon" card
(text editable in `work.empty`).

### Icons
`<Icon name="set:icon" />` — sets: `lucide` (UI, https://lucide.dev/icons),
`ri` (Remix, brand icons, https://remixicon.com), `si` (Simple Icons logos),
`brand` (extra logos such as CapCut, kept in `src/icons/brand.json`).

## Deploying (Netlify)
`netlify.toml` is included: build command `npm run build`, publish folder `dist`.
Connect the repo in Netlify, or run `npm run build` and drag the `dist` folder
into Netlify's deploy page. Update `site.url` in `src/data/site.ts`,
`site` in `astro.config.mjs`, `public/robots.txt` and `public/sitemap.xml`
if the domain changes.

## Accessibility & performance notes
- Semantic landmarks, skip link, visible focus styles, `aria-current` on the active nav link.
- Mobile menu and video player trap focus and close with `Esc`; focus returns to where you were.
- Respects "reduce motion": no intro, no smooth-scroll, no parallax, instant reveals.
- Content is visible without JavaScript.
- Images are lazy-loaded with fixed dimensions (no layout shift).
