# Content to Confirm with Arada Sub-City Administration

All `[CONFIRM ...]`, `[ADD ...]`, and `[ያረጋግጡ]` tags are stripped from visitor-facing UI (and placeholder phone/email values display as `—`). Review and replace the items below with verified official details before public launch.

## 1. Contact Information & Domain
- **Official phone number** (currently renders as `—`):
  - `src/data_files/i18n/en.json` (`contact.phone`)
  - `src/data_files/i18n/am.json` (`contact.phone`)
- **Official email address** (currently renders as `—`):
  - `src/data_files/i18n/en.json` (`contact.email`)
  - `src/data_files/i18n/am.json` (`contact.email`)
- **Office working hours** (`[CONFIRM]` / `[ያረጋግጡ]`):
  - `src/data_files/i18n/en.json` (`contact.hours`, `faq.items[0].a`)
  - `src/data_files/i18n/am.json` (`contact.hours`, `faq.items[0].a`)
- **Exact headquarters address & map pin** (currently centred on Piassa `9.035, 38.752`):
  - `src/data_files/i18n/en.json` (`contact.address`)
  - `src/data_files/i18n/am.json` (`contact.address`)
  - `src/components/sections/misc/ContactSection.astro` (OpenStreetMap `iframe` marker)
- **Production website domain** (currently placeholder `https://arada.addisababa.gov.et`):
  - `astro.config.mjs` (`site` and Starlight `head` `og:image`)
  - `src/data_files/constants.ts` (`SITE.url`)

## 2. Vision, Mission & Woreda Offices
- **Vision & Mission statements** (`[CONFIRM WITH ADMINISTRATION]` / `[ከአስተዳደሩ ያረጋግጡ]`):
  - `src/data_files/i18n/en.json` (`about.vision`, `about.mission`)
  - `src/data_files/i18n/am.json` (`about.vision`, `about.mission`)
  - Rendered in `src/components/pages/AboutPage.astro`
- **Woreda offices count and specific addresses** (`[CONFIRM COUNT AND ADDRESSES]` / `[ቁጥሩን እና አድራሻዎችን ያረጋግጡ]` — currently lists Woreda 01–10):
  - `src/data_files/i18n/en.json` (`woredas.subtitle`, `woredas.items`)
  - `src/data_files/i18n/am.json` (`woredas.subtitle`, `woredas.items`)
  - Rendered in `src/components/pages/AboutPage.astro`

## 3. Service Checklists ("What to Bring") & Service Guide
Reasonable draft document checklists, handling office names, and guide articles were written in English and Amharic and should be verified by each sector office:
- `src/data_files/servicesData.ts` — all 8 services (`civil-registration-residency-id`, `land-building-permits`, `trade-business-licensing`, `jobs-enterprise-development`, `health-services`, `education`, `sanitation-green-spaces`, `peace-security`)
- `src/content/docs/welcome-to-docs.mdx` & `src/content/docs/guides/*.mdx` (English Service Guide)
- `src/content/docs/am/welcome-to-docs.mdx` & `src/content/docs/am/guides/*.mdx` (Amharic Service Guide)

## 4. Sample News & Announcements
Marked `news.sample: true` in the kit JSON; replace with verified news before go-live:
- `src/data_files/i18n/en.json` (`news.items`) & `src/data_files/i18n/am.json` (`news.items`)
- `src/content/blog/en/digital-it-support-launch.md` & `src/content/blog/am/digital-it-support-launch.md`
- `src/content/blog/en/piassa-beautification.md` & `src/content/blog/am/piassa-beautification.md`
- `src/content/blog/en/service-week.md` & `src/content/blog/am/service-week.md`

## 5. Photography & Visual Assets
- `src/images/` — presentation visuals were AI-generated (with `product-image-2..4`, `product-image-main-2..4`, `blog/post-1..3`, and `insights/insight-1..3` cropped from the generated Addis Ababa scenes due to image generation capacity limits). Replace with real photography from Arada Sub-City offices and Piassa landmarks when available.
