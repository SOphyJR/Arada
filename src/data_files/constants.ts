import ogImageSrc from '@images/social.png';
import en from '@data/i18n/en.json';
import am from '@data/i18n/am.json';
import type { Lang } from '@utils/i18n';

export const SITE = {
  title: en.site.name,
  short: en.site.short,
  tagline: en.site.tagline,
  description: en.site.description,
  description_short: en.site.tagline,
  url: 'https://arada.addisababa.gov.et',
  author: en.footer.credit,
};

export function getLocalizedSite(lang: Lang) {
  const dict = lang === 'am' ? am : en;
  return {
    title: dict.site.name,
    short: dict.site.short,
    tagline: dict.site.tagline,
    description: dict.site.description,
    url: SITE.url,
    author: dict.footer.credit,
  };
}

export const SEO = {
  title: SITE.title,
  description: SITE.description,
  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'GovernmentOrganization',
    inLanguage: 'en-US',
    '@id': `${SITE.url}/#organization`,
    url: SITE.url,
    name: SITE.title,
    description: SITE.description,
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Arada Sub-City, Addis Ababa, Ethiopia',
    },
  },
};

export const OG = {
  locale: 'en_US',
  type: 'website',
  url: SITE.url,
  title: `${SITE.title} — ${SITE.tagline}`,
  description: SITE.description,
  image: ogImageSrc,
};
