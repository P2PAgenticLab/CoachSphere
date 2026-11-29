export const LOCALES = ["en", "te", "hi"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_KEY = "coachsphere.locale.v1";

const english = {
  language: "Language",
  english: "English",
  telugu: "Telugu",
  hindi: "Hindi",
  notifications: "Notifications",
  profile: "Profile",
} as const;

export type MessageKey = keyof typeof english;

// Telugu and Hindi catalogs are ready to fill. Until a translation lands, each key falls back to English.
const catalogs: Record<Locale, Partial<Record<MessageKey, string>>> = {
  en: english,
  te: {},
  hi: {},
};

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "te" || value === "hi";
}

export function translate(locale: string, key: MessageKey): string {
  const language = isLocale(locale) ? locale : "en";
  return catalogs[language][key] ?? english[key];
}
