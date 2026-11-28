import type { Car, CartLine, Inquiry, Part, Settings } from "../types";
import { DEFAULT_SETTINGS } from "../constants";
import { readStore, writeStore } from "./local-storage";
import type { CarRepository, InquiryRepository, PartRepository, SettingsRepository, ShopperStateRepository } from "./repositories";
import { seedCars } from "./seed-cars";
import { seedInquiries } from "./seed-inquiries";
import { seedParts } from "./seed-parts";

/** Generic upsert/remove helper shared by the collection repositories. */
function upsert<T extends { id: string }>(key: string, seed: T[], item: T): T {
  const all = readStore<T[]>(key, seed);
  const i = all.findIndex((x) => x.id === item.id);
  const next = i >= 0 ? all.map((x) => (x.id === item.id ? item : x)) : [item, ...all];
  writeStore(key, next);
  return item;
}
function removeById<T extends { id: string }>(key: string, seed: T[], id: string): void {
  writeStore(key, readStore<T[]>(key, seed).filter((x) => x.id !== id));
}

export class LocalCarRepository implements CarRepository {
  private key = "cars";
  async list(): Promise<Car[]> { return readStore<Car[]>(this.key, seedCars); }
  async getBySlug(slug: string): Promise<Car | null> { return (await this.list()).find((c) => c.slug === slug) ?? null; }
  async save(car: Car): Promise<Car> { return upsert(this.key, seedCars, car); }
  async remove(id: string): Promise<void> { removeById(this.key, seedCars, id); }
}
export class LocalPartRepository implements PartRepository {
  private key = "parts";
  async list(): Promise<Part[]> { return readStore<Part[]>(this.key, seedParts); }
  async getBySlug(slug: string): Promise<Part | null> { return (await this.list()).find((p) => p.slug === slug) ?? null; }
  async save(part: Part): Promise<Part> { return upsert(this.key, seedParts, part); }
  async remove(id: string): Promise<void> { removeById(this.key, seedParts, id); }
}
export class LocalInquiryRepository implements InquiryRepository {
  private key = "inquiries";
  async list(): Promise<Inquiry[]> { return readStore<Inquiry[]>(this.key, seedInquiries); }
  async save(inquiry: Inquiry): Promise<Inquiry> { return upsert(this.key, seedInquiries, inquiry); }
  async remove(id: string): Promise<void> { removeById(this.key, seedInquiries, id); }
}
export class LocalSettingsRepository implements SettingsRepository {
  async get(): Promise<Settings> { return { ...DEFAULT_SETTINGS, ...readStore<Partial<Settings>>("settings", {}) }; }
  async save(settings: Settings): Promise<Settings> { writeStore("settings", settings); return settings; }
}
export class LocalShopperStateRepository implements ShopperStateRepository {
  async getCart(): Promise<CartLine[]> { return readStore<CartLine[]>("cart", []); }
  async saveCart(lines: CartLine[]): Promise<void> { writeStore("cart", lines); }
  async getFavorites(): Promise<string[]> { return readStore<string[]>("favorites", []); }
  async saveFavorites(ids: string[]): Promise<void> { writeStore("favorites", ids); }
}
