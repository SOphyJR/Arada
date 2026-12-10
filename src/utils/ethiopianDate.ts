/**
 * Pure-JS Gregorian-to-Ethiopian calendar converter.
 * Outputs Amharic formatted date strings such as "ኅዳር 11 ቀን 2019 ዓ.ም."
 */

const ETHIOPIAN_MONTHS_AM = [
  'መስከረም',
  'ጥቅምት',
  'ኅዳር',
  'ታኅሣሥ',
  'ጥር',
  'የካቲት',
  'መጋቢት',
  'ሚያዝያ',
  'ግንቦት',
  'ሰኔ',
  'ሐምሌ',
  'ነሐሴ',
  'ጳጉሜን',
] as const;

// Julian Day Number for Ethiopian calendar epoch (Meskerem 1, 1 EC = Aug 29, 8 CE Julian)
const ETHIOPIC_EPOCH = 1724220.5;

function gregorianToJdn(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

export interface EthiopianDate {
  year: number;
  month: number; // 1..13
  day: number; // 1..30 (or 1..6 for month 13)
  monthName: string;
}

export function toEthiopianDate(input: Date | string): EthiopianDate {
  const date = typeof input === 'string' ? new Date(input) : input;
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();

  const jdn = gregorianToJdn(year, month, day);
  // Integer JDN epoch offset for Ethiopic calendar:
  // JD_EPOCH_OFFSET_ETHIOPIC = 1723856 (Meskerem 1, 0 EC? Let's verify directly:
  // Standard Beyene-Kudlek / Dershowitz-Reingold formula:
  // r = (jdn - 1723856) mod 1461
  // n = (r mod 365) + 365 * floor(r / 1460)
  // ethYear = 4 * floor((jdn - 1723856) / 1461) + floor(r / 365) - floor(r / 1460)
  // ethMonth = floor(n / 30) + 1
  // ethDay = (n mod 30) + 1
  const jdOffset = 1723856;
  const r = (((jdn - jdOffset) % 1461) + 1461) % 1461;
  const n = (r % 365) + 365 * Math.floor(r / 1460);

  const ethYear =
    4 * Math.floor((jdn - jdOffset) / 1461) +
    Math.floor(r / 365) -
    Math.floor(r / 1460);
  const ethMonth = Math.floor(n / 30) + 1;
  const ethDay = (n % 30) + 1;

  return {
    year: ethYear,
    month: ethMonth,
    day: ethDay,
    monthName: ETHIOPIAN_MONTHS_AM[ethMonth - 1] ?? '',
  };
}

export function toEthiopianDateString(input: Date | string): string {
  const eth = toEthiopianDate(input);
  return `${eth.monthName} ${eth.day} ቀን ${eth.year} ዓ.ም.`;
}

// Keep reference to epoch constant cleanly without unused warning
export { ETHIOPIC_EPOCH };
