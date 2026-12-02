// Store only a fingerprint and random request key in this tab, never guest details.
export async function bookingAttempt(body: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(body));
  const fingerprint = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
  const storageKey = `snapart.booking.${fingerprint}`;
  let key = crypto.randomUUID() as string;
  try {
    key = sessionStorage.getItem(storageKey) || key;
    sessionStorage.setItem(storageKey, key);
  } catch { /* The form also retains the attempt in memory when storage is restricted. */ }
  return { body, key, clear: () => {
    try { sessionStorage.removeItem(storageKey); } catch { /* Storage may be restricted. */ }
  } };
}
