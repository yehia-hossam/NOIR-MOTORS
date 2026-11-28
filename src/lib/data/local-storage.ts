/** The ONLY module that touches window.localStorage / sessionStorage. */
const PREFIX = "noir:";

export function readStore<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}
export function writeStore<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try { window.localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* quota/private mode */ }
}
export function resetAllStores(): void {
  if (typeof window === "undefined") return;
  Object.keys(window.localStorage).filter((k) => k.startsWith(PREFIX)).forEach((k) => window.localStorage.removeItem(k));
}
export function readSession(key: string): string | null {
  if (typeof window === "undefined") return null;
  try { return window.sessionStorage.getItem(PREFIX + key); } catch { return null; }
}
export function writeSession(key: string, value: string | null): void {
  if (typeof window === "undefined") return;
  try {
    if (value === null) window.sessionStorage.removeItem(PREFIX + key);
    else window.sessionStorage.setItem(PREFIX + key, value);
  } catch { /* ignore */ }
}
