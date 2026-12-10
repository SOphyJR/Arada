export const languages = {
  en: 'English',
  am: 'አማርኛ',
} as const;

export type SupportedLang = keyof typeof languages;
