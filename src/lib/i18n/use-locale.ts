"use client";

import { useSyncExternalStore } from "react";
import { isLocale, LOCALE_KEY, type Locale } from "./messages";

const listeners = new Set<() => void>();

function readLocale(): Locale {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem(LOCALE_KEY) ?? "";
  return isLocale(stored) ? stored : "en";
}

export function setStoredLocale(next: Locale) {
  window.localStorage.setItem(LOCALE_KEY, next);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, readLocale, () => "en");
}
