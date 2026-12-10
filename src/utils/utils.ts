import { toEthiopianDateString } from './ethiopianDate';

// Convert Gregorian date to localized display string.
export function formatDate(date: Date, lang: 'en' | 'am' = 'en'): string {
  if (lang === 'am') {
    return toEthiopianDateString(date);
  }
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  };

  return new Date(date).toLocaleDateString('en-US', options);
}

// Capitalize the first letter
export function capitalize(str: string): string {
  if (typeof str !== 'string' || str.length === 0) {
    return str;
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export { formatDate as default };
