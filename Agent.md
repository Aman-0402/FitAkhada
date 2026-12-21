# FitAkhada: agent rules, map and progress

Read this first, then open only the files your task touches.

## Rules

1. **Commit and push to `origin/main` after every change**, without waiting to be asked.
2. **No co-author.** No `Co-Authored-By` line or any other co-author or tool attribution in commits.
3. Add an entry to "Progress" below with every change, and keep "Still to do" current.
4. Keep `noindex` (the owner removed the on-page "Sample website" banner). No real business's name, prices or photos, no invented
   reviews or ratings. No online payment.
5. This repository is public: no lead data, no secrets.
6. Respect `prefers-reduced-motion`. Keep the page free of sideways scroll from 320px to 2560px.
7. Content width is at most 1550px (`wrap` in `src/index.css`).

## Goal

A frontend-only sample website for gyms and fitness centres, shown to owners in Bokaro Steel City to sell them a website.
English. No backend.

- Live: https://aman-0402.github.io/FitAkhada/
- Code: https://github.com/Aman-0402/FitAkhada
- Stack: React 19, TypeScript, Vite 8, Tailwind CSS 4, lucide-react, Lenis (smooth scroll).

## Pages

Separate HTML files, built by Vite (`build.rollupOptions.input` in `vite.config.ts`). Links between pages are normal links.

| URL | Page | Holds |
|---|---|---|
| `/` | Home | Hero with 3D object, photo strip, highlights, steps, closing band |
| `/membership/` | Main | Fees, batches and the free trial form |
| `/about/` | About | Story, photo, FAQ |
| `/gallery/` | Gallery | Photo wall |
| `/contact/` | Contact | Hours, address, map link, WhatsApp |

To add a page: copy a `<slug>/index.html`, set `data-page`, add it to `input` in `vite.config.ts`, add it to `NAV` and `App`.

## What the site has

- Programs cards
- Fee calculator with four plans and trainer option
- Batch timings
- Free trial form
- Visit section and phone action bar

## File map

| File | What it holds |
|---|---|
| `src/site.ts` | Name, phone, address, hours, prices, "Website by" line. Start here to adapt it for a client. |
| `src/App.tsx` | All four pages (home, membership, about, contact) plus the shared header, footer and phone bar. `page` decides which one renders. |
| `src/nav.ts` | `page` (read from `data-page` on the html element) and `href()` for links that work under the base path |
| `index.html`, `membership/index.html`, `about/index.html`, `contact/index.html` | One real HTML file per page, each with its own title and `data-page`. All load the same script. |
| `src/logic.js` | fee calculation, join and trial messages. Tested in `test/`. |
| `src/fx.tsx` | Scroll reveal, card tilt, smooth scroll, headline words, photo strip, photo placeholder |
| `src/fx.css` | Shared animations and reduced-motion switch-off |
| `src/sections.tsx` | How-it-works steps, questions and closing band |
| `src/Hero3D.tsx`, `src/wants3d.ts` | 3D dumbbell in the hero, loaded on demand |
| `src/Loader.tsx`, `src/loader3d.ts` | Intro, once per visit |
| `src/Barbell.tsx` | Flat barbell for the phone intro and hero |
| `src/iron.ts` | 3D plates and grip shared by hero and intro |
| `src/cards.tsx` | Contact cards |
| `src/index.css` | Theme colours, fonts, buttons |
| `public/photos/` | hero, s1, s2, s3, s4, s5, s6, strength, weight, women (webp) |
| `PHOTOS.md` | Source and licence of every photo |
| `vite.config.ts` | Base path `/FitAkhada/` and the Content Security Policy added at build |
| `.github/workflows/pages.yml` | Test, type check, build and deploy on every push |

## Commands

`npm run dev` (port 5185), `npm test`, `npm run check`, `npm run build`.

If a deploy fails with "Fetching artifact metadata failed", re-run it: `gh run rerun <run id>`.

## Progress

- 2026-12-21: Phone header. The row of page links that slid off the screen is gone. Below 768px one menu button opens a panel with every page, the opening hours, Call and WhatsApp (`src/PhoneMenu.tsx`, `src/menu.css`; page names, icons and hints are listed in `PhoneMenu.tsx`).
- 2026-12-20: gallery keeps each photo's space while loading; the hero 3D rests while the intro is on screen.
- 2026-12-20: full pass. 4-second intro once per visit (`src/Loader.tsx`; 3D barbell in `src/loader3d.ts` on wide screens, flat drawing on phones; `?intro` replays it). Hero dumbbell rebuilt with rounded rubber plates and a knurled grip, and it sways instead of spinning (`src/iron.ts`). Phones get a pressing barbell in the hero. Yoga card has a photo. About gained "What you get on the floor" and a closing band. Contact is three cards with an open-now line and ready questions. Thin step borders, two gallery columns on phones.
- 2026-12-20: the second row of the Home word strip showed only dots; its words are visible now. Long headings can wrap on narrow phones.
- 2026-12-18: added README.md (what the site is, live link, pages).
- First version of the gym demo: features above, tests, GitHub Pages deploy.
- Added a Content Security Policy to the built page.
- Redesign: width up to 1550px, photo hero, CC0 stock photos, animated placeholders, scroll reveal,
  parallax-style motion, card tilt, photo strip, progress line, smooth scrolling.

- Section polish: sticky header, how-it-works steps, questions, closing photo band.

- Fixed sideways scrolling on phones before reveal animations ran (`overflow-x: clip` on html and body).

- Three.js hero: a turning dumbbell (`src/Hero3D.tsx`) only for screens 760px and wider with WebGL and no reduced-motion setting. It is a separate 133 KB (gzip) file, so phones never download it. `src/wants3d.ts` holds the check and must not import Three.js.

- Removed the scroll progress line at the top of the page.

- Split into four real pages (Home, membership, About, Contact) with a shared header, footer and phone bar.

- Added eye-catching extras on Home (`src/flair.tsx`, `src/extras.tsx`, styles at the end of `src/fx.css`): cursor glow, magnetic buttons, click burst and card spotlight (mouse devices only, off with reduced motion), shine on buttons, a word marquee, count-up numbers worked out from the site's own data (no invented claims), and a BMI gauge with an animated needle that suggests a starting program.

- Design polish from the design-taste checklist: balanced headings, no scale-from-zero animations, no repeating stripe gradients, a quicker ease-out on scroll reveals, pressed and invalid-field states, and the counted numbers redone as a left-aligned strip in the text colour (they were accent-coloured and unreadable on pale pages for the yellow and lime themes).
- 2026-12-20: Polish: removed the glow that followed the cursor; outline words in the moving band are clean now (no stray lines inside letters).
- 2026-12-20: `PLACE.phone` in `src/site.ts` is now the owner's own number (their decision), so WhatsApp messages
  and the Call buttons reach them while this is a demo. Put the client's number there for a real business.

## Still to do

- Real business name, phone number, address and prices from the client (`src/site.ts`).
- The owner's own photos in place of the stock ones.
- Accessibility: checked 2026-12-20, five pages at 320 to 2560px, no automated (axe) errors. Not checked with a screen reader or on a real phone.
- Speed budget and uptime monitoring are not set up.
