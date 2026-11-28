"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { DEFAULT_SETTINGS } from "./constants";
import { repos } from "./data";
import { seedCars } from "./data/seed-cars";
import { seedInquiries } from "./data/seed-inquiries";
import { seedParts } from "./data/seed-parts";
import type { Car, CartLine, Inquiry, InquiryStatus, InquiryType, Part, Settings } from "./types";
import { uid } from "./utils";

interface NewInquiry {
  type: InquiryType; name: string; phone: string; subject: string; message: string; payload?: Record<string, string>;
}

interface Store {
  ready: boolean;
  cars: Car[]; parts: Part[]; inquiries: Inquiry[]; settings: Settings;
  cart: CartLine[]; favorites: string[];
  cartOpen: boolean; setCartOpen: (o: boolean) => void;
  cartCount: number; cartTotal: number;
  saveCar: (c: Car) => Promise<void>; deleteCar: (id: string) => Promise<void>;
  savePart: (p: Part) => Promise<void>; deletePart: (id: string) => Promise<void>;
  addInquiry: (i: NewInquiry) => Promise<Inquiry>;
  setInquiryStatus: (id: string, s: InquiryStatus) => Promise<void>;
  deleteInquiry: (id: string) => Promise<void>;
  saveSettings: (s: Settings) => Promise<void>;
  toggleFavorite: (carId: string) => void;
  addToCart: (partId: string, qty?: number) => void;
  setQty: (partId: string, qty: number) => void;
  removeFromCart: (partId: string) => void;
  clearCart: () => void;
  reload: () => Promise<void>;
}

const Ctx = createContext<Store | null>(null);

function persistCart(n: CartLine[]): CartLine[] { void repos.shopper.saveCart(n); return n; }

export function useStore(): Store {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside <DataProvider>");
  return v;
}

/**
 * Single source of truth for client state. Starts from seed data so server and first
 * client render match, then hydrates from the repositories. Listens to `storage`
 * events so other tabs (e.g. the admin) update the public site live.
 */
export function DataProvider({ children }: { children: ReactNode }) {
  const [cars, setCars] = useState<Car[]>(seedCars);
  const [parts, setParts] = useState<Part[]>(seedParts);
  const [inquiries, setInquiries] = useState<Inquiry[]>(seedInquiries);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [ready, setReady] = useState(false);

  const reload = useCallback(async () => {
    const [c, p, i, s, cl, f] = await Promise.all([
      repos.cars.list(), repos.parts.list(), repos.inquiries.list(), repos.settings.get(),
      repos.shopper.getCart(), repos.shopper.getFavorites(),
    ]);
    setCars(c); setParts(p); setInquiries(i); setSettings(s); setCart(cl); setFavorites(f); setReady(true);
  }, []);

  useEffect(() => {
    void reload();
    const onStorage = (e: StorageEvent) => { if (e.key === null || e.key.startsWith("noir:")) void reload(); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [reload]);

  const saveCar = useCallback(async (c: Car) => {
    await repos.cars.save(c);
    setCars((prev) => (prev.some((x) => x.id === c.id) ? prev.map((x) => (x.id === c.id ? c : x)) : [c, ...prev]));
  }, []);
  const deleteCar = useCallback(async (id: string) => {
    await repos.cars.remove(id);
    setCars((prev) => prev.filter((x) => x.id !== id));
    setFavorites((prev) => { const n = prev.filter((x) => x !== id); void repos.shopper.saveFavorites(n); return n; });
  }, []);
  const savePart = useCallback(async (p: Part) => {
    await repos.parts.save(p);
    setParts((prev) => (prev.some((x) => x.id === p.id) ? prev.map((x) => (x.id === p.id ? p : x)) : [p, ...prev]));
  }, []);
  const deletePart = useCallback(async (id: string) => {
    await repos.parts.remove(id);
    setParts((prev) => prev.filter((x) => x.id !== id));
    setCart((prev) => { const n = prev.filter((x) => x.partId !== id); void repos.shopper.saveCart(n); return n; });
  }, []);

  const addInquiry = useCallback(async (i: NewInquiry) => {
    const inq: Inquiry = { id: uid("inq"), status: "new", createdAt: new Date().toISOString(), payload: {}, ...i };
    await repos.inquiries.save(inq);
    setInquiries((prev) => [inq, ...prev]);
    return inq;
  }, []);
  const setInquiryStatus = useCallback(async (id: string, status: InquiryStatus) => {
    const found = inquiries.find((x) => x.id === id);
    if (!found) return;
    const next = { ...found, status };
    await repos.inquiries.save(next);
    setInquiries((prev) => prev.map((x) => (x.id === id ? next : x)));
  }, [inquiries]);
  const deleteInquiry = useCallback(async (id: string) => {
    await repos.inquiries.remove(id);
    setInquiries((prev) => prev.filter((x) => x.id !== id));
  }, []);
  const saveSettings = useCallback(async (s: Settings) => { await repos.settings.save(s); setSettings(s); }, []);

  const toggleFavorite = useCallback((carId: string) => {
    setFavorites((prev) => {
      const n = prev.includes(carId) ? prev.filter((x) => x !== carId) : [...prev, carId];
      void repos.shopper.saveFavorites(n);
      return n;
    });
  }, []);

  const addToCart = useCallback((partId: string, qty = 1) => {
    setCart((prev) => persistCart(prev.some((l) => l.partId === partId)
      ? prev.map((l) => (l.partId === partId ? { ...l, qty: l.qty + qty } : l))
      : [...prev, { partId, qty }]));
    setCartOpen(true);
  }, []);
  const setQty = useCallback((partId: string, qty: number) => {
    setCart((prev) => persistCart(qty <= 0 ? prev.filter((l) => l.partId !== partId) : prev.map((l) => (l.partId === partId ? { ...l, qty } : l))));
  }, []);
  const removeFromCart = useCallback((partId: string) => setCart((prev) => persistCart(prev.filter((l) => l.partId !== partId))), []);
  const clearCart = useCallback(() => setCart(persistCart([])), []);

  const cartCount = useMemo(() => cart.reduce((a, l) => a + l.qty, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((a, l) => a + l.qty * (parts.find((p) => p.id === l.partId)?.price ?? 0), 0), [cart, parts]);

  const value: Store = {
    ready, cars, parts, inquiries, settings, cart, favorites, cartOpen, setCartOpen, cartCount, cartTotal,
    saveCar, deleteCar, savePart, deletePart, addInquiry, setInquiryStatus, deleteInquiry, saveSettings,
    toggleFavorite, addToCart, setQty, removeFromCart, clearCart, reload,
  };

  return (
    <Ctx.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </Ctx.Provider>
  );
}
