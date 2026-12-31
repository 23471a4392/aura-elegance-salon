import { SUPPORTED_CURRENCY_RATES } from '../data/forexRatesData';
import type { SupportedLocale } from './dictionaries';

const LOCALE_TAGS: Record<SupportedLocale, string> = {
  en: 'en-IN',
  kn: 'kn-IN',
  hi: 'hi-IN',
};

export function formatSalonCurrency(
  amountINR: number,
  locale: SupportedLocale = 'en',
  currencyCode = 'INR'
): string {
  const safeAmount = Number.isFinite(amountINR) ? amountINR : 0;
  const tag = LOCALE_TAGS[locale] ?? 'en-IN';
  const entry = SUPPORTED_CURRENCY_RATES.find((c) => c.code === currencyCode);
  if (!entry || currencyCode === 'INR') {
    return new Intl.NumberFormat(tag, {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Math.round(safeAmount));
  }

  const converted = safeAmount * entry.exchangeRateToINR;
  return new Intl.NumberFormat(tag, {
    style: 'currency',
    currency: entry.code,
    maximumFractionDigits: 2,
  }).format(Math.round(converted * 100) / 100);
}

export function formatSalonDate(isoDate: string, locale: SupportedLocale = 'en'): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat(LOCALE_TAGS[locale] ?? 'en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}
