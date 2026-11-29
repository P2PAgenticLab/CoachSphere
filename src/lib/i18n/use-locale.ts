"use client";

import { useState } from "react";
import { isLocale, LOCALE_KEY, type Locale } from "./messages";

export function useLocale(): Locale {
  const [locale] = useState<Locale>(() => {
    if (typeof window === "undefined") return "en";
    const stored = window.localStorage.getItem(LOCALE_KEY);
    return stored && isLocale(stored) ? stored : "en";
  });
  return locale;
}
