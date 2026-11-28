import type { Car, Part, Settings } from "./types";
import { formatPrice } from "./utils";

export function whatsappUrl(number: string, text: string): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
export const carMessage = (c: Car, s: Settings) =>
  `مرحبًا NOIR MOTORS، أرغب بالاستفسار عن ${c.brand} ${c.model} ${c.year} (${formatPrice(c.price, s.currency)}).`;
export const rentalMessage = (c: Car, s: Settings) =>
  `مرحبًا، أرغب باستئجار ${c.brand} ${c.model} ${c.year} (يوميًا ${formatPrice(c.rentDaily, s.currency)}).`;
export const partMessage = (p: Part) =>
  `مرحبًا، أستفسر عن القطعة: ${p.name} — رقم القطعة ${p.partNumber}.`;
export const generalMessage = () => "مرحبًا NOIR MOTORS، لدي استفسار عام.";
