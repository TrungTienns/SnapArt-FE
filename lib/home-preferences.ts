export type Locale = "en" | "vi";

let introSeen = false;
let noticeAccepted = false;
let savedLocale: Locale | null = null;

export function getSavedLanguage(): Locale {
  if (savedLocale) return savedLocale;
  try {
    const stored = localStorage.getItem("snapart.language");
    if (stored === "vi" || stored === "en") return stored;
  } catch { /* Use the in-memory fallback. */ }
  try {
    const match = /(?:^|;\s*)snapart\.language=(vi|en)(?:;|$)/.exec(document.cookie);
    if (match) return match[1] as Locale;
  } catch { /* Use the in-memory fallback. */ }
  return "en";
}

export function setAppLanguage(locale: Locale) {
  savedLocale = locale;
  if (typeof document !== "undefined") {
    document.documentElement.lang = locale;
    document.cookie = `snapart.language=${locale}; path=/; max-age=31536000; samesite=lax`;
  }
  try { localStorage.setItem("snapart.language", locale); } catch { /* Use the in-memory fallback. */ }
}

export function shouldShowIntro() {
  if (introSeen) return false;
  try { return !sessionStorage.getItem("snapart.intro-seen"); }
  catch { return true; }
}

export function rememberIntro() {
  introSeen = true;
  try { sessionStorage.setItem("snapart.intro-seen", "1"); } catch { /* Use the in-memory fallback. */ }
}

export function hasAcceptedNotice() {
  if (noticeAccepted) return true;
  try { return localStorage.getItem("snapart.cookie-notice") === "1"; }
  catch { return false; }
}

export function acceptNotice() {
  noticeAccepted = true;
  try { localStorage.setItem("snapart.cookie-notice", "1"); } catch { /* Use the in-memory fallback. */ }
}
