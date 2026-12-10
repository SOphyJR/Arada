import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://arada.addisababa.gov.et',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'am'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  prefetch: true,
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          am: 'am',
        },
      },
    }),
    starlight({
      title: 'Arada Service Guide',
      locales: {
        root: {
          label: 'English',
          lang: 'en',
        },
        am: {
          label: 'አማርኛ',
          lang: 'am',
        },
      },
      sidebar: [
        {
          label: 'Service Guide',
          translations: {
            am: 'የአገልግሎት መመሪያ',
          },
          items: [
            {
              label: 'Getting Started',
              translations: { am: 'መግቢያ እና አጠቃላይ መመሪያ' },
              slug: 'guides/getting-started',
            },
            {
              label: 'Residency ID & Civil Registration',
              translations: { am: 'የነዋሪነት መታወቂያ እና የሲቪል ምዝገባ' },
              slug: 'guides/residency-id',
            },
            {
              label: 'Trade & Business Licence',
              translations: { am: 'የንግድ ፈቃድ እና ምዝገባ' },
              slug: 'guides/trade-licence',
            },
            {
              label: 'Land & Building Permit',
              translations: { am: 'የመሬት እና የግንባታ ፈቃድ' },
              slug: 'guides/building-permit',
            },
          ],
        },
      ],
      disable404Route: true,
      customCss: ['./src/assets/styles/starlight.css'],
      favicon: '/favicon.ico',
      components: {
        SiteTitle: './src/components/ui/starlight/SiteTitle.astro',
        Head: './src/components/ui/starlight/Head.astro',
        MobileMenuFooter:
          './src/components/ui/starlight/MobileMenuFooter.astro',
        ThemeSelect: './src/components/ui/starlight/ThemeSelect.astro',
      },
      head: [
        {
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content: 'https://arada.addisababa.gov.et/social.png',
          },
        },
      ],
    }),
    mdx(),
  ],
  experimental: {
    clientPrerender: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
