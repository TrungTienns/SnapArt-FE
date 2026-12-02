let introSeen = false;
let noticeAccepted = false;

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
