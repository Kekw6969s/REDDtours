import { en } from '@i18n/en';
import { ar } from '@i18n/ar';
import { de } from '@i18n/de';
import { ru } from '@i18n/ru';
import type { Translations } from '@i18n/en';

export type Locale = 'en' | 'ar' | 'de' | 'ru';

export const defaultLocale: Locale = 'en';
export const locales: Locale[] = ['en', 'ar', 'de', 'ru'];

export const rtlLocales: Locale[] = ['ar'];

export function isRTL(locale: Locale): boolean {
  return rtlLocales.includes(locale);
}

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

function deepMerge<T extends Record<string, unknown>>(
  base: T,
  override: DeepPartial<T> | Record<string, unknown>,
): T {
  const out: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(override ?? {})) {
    const baseValue = (base as Record<string, unknown>)[key];
    if (isPlainObject(baseValue) && isPlainObject(value)) {
      out[key] = deepMerge(baseValue, value);
    } else if (value !== undefined && value !== null && value !== '') {
      out[key] = value;
    } else {
      out[key] = baseValue;
    }
  }
  return out as T;
}

const translations: Record<Locale, Translations> = {
  en,
  ar: deepMerge(en, ar as DeepPartial<Translations>),
  de: deepMerge(en, de as DeepPartial<Translations>),
  ru: deepMerge(en, ru as DeepPartial<Translations>),
};

export function getTranslations(locale: Locale): Translations {
  return translations[locale] ?? en;
}

export function getLocaleFromPath(path: string): Locale {
  const segments = path.split('/').filter(Boolean);
  const firstSegment = segments[0] as Locale | undefined;
  return locales.includes(firstSegment as Locale) ? (firstSegment as Locale) : defaultLocale;
}

export function getLocalizedPath(path: string, locale: Locale): string {
  const segments = path.split('/').filter(Boolean);
  if (locales.includes(segments[0] as Locale)) {
    segments[0] = locale;
  } else {
    segments.unshift(locale);
  }
  return '/' + segments.join('/');
}

export function removeLocaleFromPath(path: string): string {
  const segments = path.split('/').filter(Boolean);
  if (locales.includes(segments[0] as Locale)) {
    segments.shift();
  }
  return '/' + segments.join('/');
}

export interface LanguageInfo {
  code: Locale;
  label: string;
  flag: string;
}

export const languages: LanguageInfo[] = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
];
