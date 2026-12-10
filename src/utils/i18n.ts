import en from '@data/i18n/en.json';
import am from '@data/i18n/am.json';

export type Lang = 'en' | 'am';
export type LocaleData = typeof en;

const dictionaries: Record<Lang, LocaleData> = {
  en,
  am,
};

/**
 * Strip template confirmation/placeholder tags from visitor-facing text.
 * Placeholder phone/email entries become "—".
 */
export function sanitizePublicText(text: string): string {
  const trimmed = text.trim();
  if (/^\[(ADD OFFICIAL|ይፋዊ\s+[^\]]+ያስገቡ)[^\]]*\]$/i.test(trimmed)) {
    return '—';
  }
  return trimmed
    .replace(/\[(CONFIRM|ADD)[^\]]*\]\s*/gi, '')
    .replace(/\[(ከአስተዳደሩ\s*ያረጋግጡ|ቁጥሩን\s*እና\s*አድራሻዎችን\s*ያረጋግጡ|ያረጋግጡ)\]\s*/g, '')
    .trim();
}

export function getLangFromUrl(url: URL | string): Lang {
  const pathname = typeof url === 'string' ? url : url.pathname;
  return pathname === '/am' || pathname.startsWith('/am/') ? 'am' : 'en';
}

export function getLocaleData(lang: Lang): LocaleData {
  return dictionaries[lang] ?? dictionaries.en;
}

/**
 * Resolve a dot-separated translation key with dev-mode missing-key warning.
 */
export function t(lang: Lang, key: string): string {
  const dict = dictionaries[lang] ?? dictionaries.en;
  const parts = key.split('.');
  let current: unknown = dict;

  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      current = undefined;
      break;
    }
  }

  if (typeof current !== 'string') {
    if (import.meta.env.DEV) {
      console.warn(`[i18n] Missing or non-string key "${key}" for locale "${lang}"`);
    }
    if (lang !== 'en') {
      return t('en', key);
    }
    return key;
  }

  return sanitizePublicText(current);
}

/**
 * Build a localized route path preserving the page route across en and am.
 */
export function getLocalizedPath(path: string, lang: Lang): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const stripped = normalized.replace(/^\/am(\/|$)/, '/');
  if (lang === 'am') {
    return stripped === '/' ? '/am/' : `/am${stripped}`;
  }
  return stripped || '/';
}
