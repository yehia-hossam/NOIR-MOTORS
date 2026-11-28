/**
 * Persistence contracts. UI code depends ONLY on these interfaces (via the store).
 * To move to a real backend, implement them against your API/DB and swap the
 * instances exported from ./index.ts. Nothing else needs to change.
 */
import type { Car, CartLine, Inquiry, Part, Settings } from "../types";

export interface CarRepository {
  list(): Promise<Car[]>;
  getBySlug(slug: string): Promise<Car | null>;
  save(car: Car): Promise<Car>;
  remove(id: string): Promise<void>;
}
export interface PartRepository {
  list(): Promise<Part[]>;
  getBySlug(slug: string): Promise<Part | null>;
  save(part: Part): Promise<Part>;
  remove(id: string): Promise<void>;
}
export interface InquiryRepository {
  list(): Promise<Inquiry[]>;
  save(inquiry: Inquiry): Promise<Inquiry>;
  remove(id: string): Promise<void>;
}
export interface SettingsRepository {
  get(): Promise<Settings>;
  save(settings: Settings): Promise<Settings>;
}
/** Per-visitor state (cart + favorites). In production this maps to cookies/session/user profile. */
export interface ShopperStateRepository {
  getCart(): Promise<CartLine[]>;
  saveCart(lines: CartLine[]): Promise<void>;
  getFavorites(): Promise<string[]>;
  saveFavorites(ids: string[]): Promise<void>;
}
