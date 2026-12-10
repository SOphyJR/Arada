import { getLocalizedPath, t, type Lang } from './i18n';

export function getNavStrings(lang: Lang) {
  return {
    navBarLinks: [
      { name: t(lang, 'nav.home'), url: getLocalizedPath('/', lang) },
      { name: t(lang, 'nav.services'), url: getLocalizedPath('/services', lang) },
      { name: t(lang, 'nav.about'), url: getLocalizedPath('/about', lang) },
      { name: t(lang, 'nav.news'), url: getLocalizedPath('/news', lang) },
      { name: t(lang, 'nav.contact'), url: getLocalizedPath('/contact', lang) },
    ],
    footerLinks: [
      {
        section: t(lang, 'footer.quick'),
        links: [
          { name: t(lang, 'nav.home'), url: getLocalizedPath('/', lang) },
          { name: t(lang, 'nav.about'), url: getLocalizedPath('/about', lang) },
          { name: t(lang, 'nav.news'), url: getLocalizedPath('/news', lang) },
          { name: t(lang, 'nav.contact'), url: getLocalizedPath('/contact', lang) },
          { name: t(lang, 'nav.guide'), url: lang === 'am' ? '/am/welcome-to-docs/' : '/welcome-to-docs/' },
        ],
      },
      {
        section: t(lang, 'footer.services'),
        links: [
          {
            name: t(lang, 'services.items.0.title'),
            url: getLocalizedPath('/services/civil-registration-residency-id', lang),
          },
          {
            name: t(lang, 'services.items.1.title'),
            url: getLocalizedPath('/services/land-building-permits', lang),
          },
          {
            name: t(lang, 'services.items.2.title'),
            url: getLocalizedPath('/services/trade-business-licensing', lang),
          },
          {
            name: t(lang, 'nav.services'),
            url: getLocalizedPath('/services', lang),
          },
        ],
      },
    ],
  };
}
