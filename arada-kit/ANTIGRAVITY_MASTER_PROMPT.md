# MASTER PROMPT — Rebrand ScrewFast into the Arada Sub-City Administration website

You are working in an Astro project that is the ScrewFast template (Astro + Tailwind + Preline + Starlight docs, with an existing English/French i18n setup and a globe language picker). Turn it into a **frontend-only, presentation-ready official website for Arada Sub-City Administration (የአራዳ ክፍለ ከተማ አስተዳደር), Addis Ababa**, with **English and Amharic fully working**. Keep the ScrewFast design language exactly: the rounded floating navbar, large bold hero with image on the right, logo strip section, angled product image band, cards, FAQ accordion, dark-mode toggle, footer. Only rebrand content, colors, images and language. No backend, no database.

## 0. Before you change anything
1. Read `AI_GUIDE.md`, `README.md`, `astro.config.mjs`, `src/content.config.ts`, `src/utils/`, `src/data_files/`, `src/components/`, `src/layouts/`, `src/pages/` (including `src/pages/fr/`). Summarise how i18n, the language picker and Starlight locales currently work.
2. `git checkout -b arada-rebrand`. Run `npm install` and `npm run dev` to confirm the template builds before editing.
3. The kit folder `arada-kit/` in the project root contains: `content/en.json`, `content/am.json` (ALL site text), `brand/` (logo.svg, logo-dark.svg, icon.svg, icon.png, icon-maskable.png), `docs/IMAGE_PLAN.md`. Use these as the single source of truth.

## 1. Language: replace French with Amharic (am)
- Replace the `fr` locale with `am` everywhere: `astro.config.mjs` (Astro i18n + Starlight `locales`), routes (`src/pages/fr` → `src/pages/am`), content collections, utils, language picker, sitemap/hreflang.
- Move the kit JSON to `src/data_files/i18n/en.json` and `src/data_files/i18n/am.json`, add a typed helper `t(lang, key)` and `getLangFromUrl()`. **Every visible string must come from these files** — navbar, hero, buttons, cards, FAQ, footer, form labels, aria-labels, page titles, meta descriptions, 404 page. No hardcoded English left in Amharic pages.
- Language picker labels: `English` and `አማርኛ`. Switching keeps the user on the same page in the other language; remember the choice in localStorage (try/catch).
- Set `<html lang="am">` on Amharic pages, add `hreflang` alternates.
- Amharic dates: show news dates in the Ethiopian calendar with Amharic month names (e.g. ኅዳር 11 ቀን 2019 ዓ.ም.) using a small pure-JS converter in `src/utils/ethiopianDate.ts`; English pages keep Gregorian.

## 2. Amharic typography (must look beautiful)
- Install `@fontsource/noto-sans-ethiopic` and `@fontsource/noto-serif-ethiopic` (verify exact package names on npm; use the variable versions if they exist). Self-host — no external font requests.
- Font stacks: English keeps the template font. For `:lang(am)`: headings `"Noto Serif Ethiopic", "Noto Sans Ethiopic", serif` weight 700; body `"Noto Sans Ethiopic", sans-serif` weight 400/500.
- For `:lang(am)`: line-height 1.75 for body and 1.35 for headings, `letter-spacing: 0` (Ethiopic must never be tracked), body size one step larger than English, hero heading `clamp()` so long Amharic lines don't overflow on 360px phones. Check every button and nav item for overflow/wrapping in Amharic.

## 3. Brand
- Name: "Arada Sub-City Administration" / "የአራዳ ክፍለ ከተማ አስተዳደር". Logo: `arada-kit/brand/logo.svg` (light) and `logo-dark.svg` (dark mode). Favicons/PWA icons from `brand/`. Update manifest name, `social.png`, site title, meta, `package.json` name, README.
- Colors: replace the ScrewFast yellow `#F5C518`-family with gold `#E2A93B`, and the orange CTA/active colour with teal `#0E5E66` (hover `#0B4A50`). Keep neutrals. Update Tailwind theme / CSS variables in one place; check dark mode contrast (WCAG AA).
- Remove all ScrewFast, hardware, screw, bolt, construction-supply and e-commerce wording. At the end, `grep -ri "screwfast\|screw\|hardware\|bolt"` must return nothing in `src/` and `public/` (except license files).

## 4. Pages and sections (map template → Arada)
- **Navbar**: Home, Services, About, News, Contact, "Staff Portal" (replaces Log in, opens https://arada-dgaf.vercel.app in a new tab), language picker, dark-mode toggle.
- **Home**: Hero (hero.*) with `hero-image.avif`; replace the avatars + "4.8/5 from 12.8k reviews" with the `hero.trust` line and a small gold arch icon. "Trusted by Industry Leaders" → `partners` as text-styled badges in the same strip layout (no third-party logos). Angled image band → heritage photos. Stats row (stats). Services grid (services, 8 items with icons). Digital services (digital, featured Arada Digaf card with badge "Report. Track. Resolve."). Heritage of Arada (landmarks). Latest news (3 posts). FAQ accordion (faq). CTA band → Contact.
- **Services** (replaces Products): the 8 services as cards; each card opens a detail page `/services/[slug]` (+ `/am/services/[slug]`) with description, "What to bring" list, office, hours. Write reasonable requirement lists in both languages and mark them in CONTENT_TO_CONFIRM.md.
- **About** (replaces the template's Services page): history, heritage, location, vision, mission, core values, woreda offices grid.
- **News** (replaces Blog): convert the blog collection to bilingual news posts from `news.items` (3 posts, en + am markdown). Replace author avatars with the Arada logo mark. Remove Insights or turn them into the 3 heritage stories.
- **Contact**: address, phone, email, hours, an embedded OpenStreetMap iframe centred on Piassa/Arada (lat 9.035, lng 38.752), and the contact form — frontend only: validation, success toast using `contact.form.sent`, no network request.
- **Starlight docs**: convert into a bilingual "Service Guide" (getting started, residency ID, trade licence, building permit) using the brand logo, OR if that is too heavy remove docs from the nav and build. Do not leave ScrewFast docs content.
- **404** page in both languages.
- Remove product pages, cart/pricing remnants and any unused routes. Keep Vercel config working.

## 5. Images
Follow `arada-kit/docs/IMAGE_PLAN.md`. Keep the same filenames and paths so imports don't break; generate each image with your image tool using the style line at the top of the plan, export as AVIF at similar dimensions. If `src/images/arada-photos/` exists, prefer those real photos. Every image needs meaningful `alt` text in both languages.

## 6. Content rules
- Use only the facts in the kit JSON. Do not invent officials' names, phone numbers, emails, statistics or addresses.
- Strip `[CONFIRM ...]`, `[ADD ...]`, `[ያረጋግጡ]` tags from what the visitor sees; where phone/email are still placeholders show "—". List every such item with its file location in `CONTENT_TO_CONFIRM.md` at the project root.
- News items are sample content: list them in CONTENT_TO_CONFIRM.md too.

## 7. Quality bar (presentation-ready)
- `npm run build` passes with zero errors and zero type errors; `npm run preview` works.
- Test every page in EN and AM, light and dark, at 360px, 768px and 1440px. No overflow, no missing translations (add a dev check that logs any missing key).
- Lighthouse ≥ 90 for Performance, Accessibility, Best Practices, SEO on Home in both languages.
- Keyboard focus visible, reduced-motion respected.

## 8. Deliver
1. Short summary of what changed and the list from CONTENT_TO_CONFIRM.md.
2. Screenshots of Home (EN + AM, light + dark, desktop + mobile) in `delivery/screenshots/`.
3. A zip `delivery/arada-website-source.zip` of the project without `node_modules`, `.astro`, `dist`.
4. A built `delivery/dist.zip` that can be dragged into Vercel/Netlify.
Work step by step, commit after each numbered section, and do not stop until section 8 is complete.
