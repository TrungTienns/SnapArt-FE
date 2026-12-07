"use client";

import { useSyncExternalStore } from "react";
import { en, type TranslationType } from "./en";
import { vi } from "./vi";
import type { Locale } from "@/lib/home-preferences";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  return () => observer.disconnect();
}

const getLanguage = (): Locale =>
  document.documentElement.lang.split("-")[0].toLowerCase() === "vi" ? "vi" : "en";
const getServerLanguage = (): Locale => "en";

export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, getLanguage, getServerLanguage);
}

export function useMessages(): TranslationType {
  const language = useLocale();
  return language === "vi" ? vi : en;
}

export function useHeaderMessages() {
  return useMessages().header;
}

export function useDrawingMessages() {
  return useMessages().drawing;
}
