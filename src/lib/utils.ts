export function cn(...c: Array<string | false | null | undefined>): string {
  return c.filter(Boolean).join(" ");
}
export function formatPrice(n: number, currency: string): string {
  return `${n.toLocaleString("en-US")} ${currency}`;
}
export function formatKm(n: number): string {
  return n === 0 ? "0 كم" : `${n.toLocaleString("en-US")} كم`;
}
export function uid(prefix = "id"): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
export function slugify(s: string): string {
  return s.toLowerCase().trim().replace(/[^a-z0-9\u0600-\u06FF]+/g, "-").replace(/^-+|-+$/g, "");
}
export function formatDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("ar-EG-u-nu-latn", { year: "numeric", month: "short", day: "numeric" });
}
