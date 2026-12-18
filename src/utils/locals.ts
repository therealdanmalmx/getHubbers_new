// Every language you support, plus the country that uses it.
const countryLanguages = {
  DE: "de",
  DK: "da",
  ES: "es",
  FI: "fi",
  FR: "fr",
  IE: "ie",
  IT: "it",
  NL: "nl",
  NO: "nb",
  PL: "pl",
  PT: "pt",
  SE: "sv",
} as const;

type CountryCode = keyof typeof countryLanguages;
export type Locale = (typeof countryLanguages)[CountryCode] | "en";

const FALLBACK_COUNTRY: CountryCode = "SE";

const isCountryCode = (value: string): value is CountryCode =>
  value in countryLanguages;

// Safe to call during SSR or in private mode, where localStorage can throw or be missing.
export function getCountryCode(): CountryCode {
  try {
    const stored = globalThis.localStorage
      ?.getItem("country_code")
      ?.toUpperCase();
    if (stored && isCountryCode(stored)) return stored;
  } catch {
    /* ignore */
  }
  return FALLBACK_COUNTRY;
}

// The country's language, e.g. "sv" for SE.
export const getCountryLocale = (): Locale =>
  countryLanguages[getCountryCode()];

// Country language first, then English.
export const getLocales = (): Locale[] => [getCountryLocale(), "en"];
export const getDefaultLocale = (): Locale => getCountryLocale();

export const isLocale = (value: string): value is Locale =>
  (getLocales() as string[]).includes(value);

// Built from the country code, so you don't need a table entry per country.
export function getLocaleTags(locale: Locale): {
  hreflang: string;
  og: string;
} {
  if (locale === "en") return { hreflang: "en", og: "en_GB" };
  const cc = getCountryCode();
  return { hreflang: `${locale}-${cc}`, og: `${locale}_${cc}` };
}

export const siteUrl = (
  import.meta.env.VITE_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");
