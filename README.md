# NOIR MOTORS — luxury automotive marketplace (demo)

Next.js 14 (App Router) · TypeScript (strict) · Tailwind CSS · Framer Motion · Lucide · React Hook Form + Zod.
Arabic RTL by default (IBM Plex Sans Arabic). No database, no API keys.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run lint
npm run build && npm start
```

Copy `.env.example` to `.env.local` to set the WhatsApp number (placeholder by default) and site URL.

## Admin demo access

Open `/admin` — email `admin@noir.demo`, password `noir-demo`.
**Demo only and NOT secure**: a sessionStorage flag guards the UI and the credentials are in client code.
Never ship this as real authentication. Replace with server-side auth before production.

## Architecture

```
src/app/                 routes (/, /cars, /cars/[slug], /rent, /sell, /parts, /parts/[slug],
                         /favorites, /checkout, /contact, /services, /about, /admin, sitemap, robots)
src/components/          UI (Hero, HotspotScene, CarsExplorer, forms, cart drawer, admin/*)
src/lib/types.ts         domain types
src/lib/data/
  repositories.ts        interfaces: Car/Part/Inquiry/Settings/ShopperState repositories
  local-repositories.ts  LocalStorage implementations (seed fallback)
  local-storage.ts       the ONLY file that touches localStorage/sessionStorage
  index.ts               composition root (swap adapters here)
  seed-*.ts              13 cars, 24 parts, 6 inquiries
src/lib/store.tsx        DataProvider: shared state, calls repositories, syncs across tabs
```

Admin edits go through the same store the public pages read, so changes appear immediately
(and in other open tabs via the `storage` event).

## Data persistence and limits

- All data lives in the browser's localStorage under the `noir:` prefix (per browser, per device).
- Inquiries, rental/sell requests and orders are stored locally only; nothing is sent anywhere.
- Sell-form images: only file names are stored, files are not uploaded.
- Car/part detail pages for seed items are pre-rendered; items created in admin resolve client-side
  (no SSR metadata for them).
- Categories are fixed in `src/lib/constants.ts`; the admin Categories tab is read-only counts.
- Seed images are Unsplash URLs that were not verified; broken URLs fall back to a branded placeholder.
  Replace images in `src/lib/images.ts` or per item in Admin.
- Hero headlight glow positions are approximate CSS overlays; tune in `Hero.tsx` for your photo.
- Prices use a configurable currency symbol (Admin > Settings). WhatsApp number is a placeholder.

## Future backend integration

1. Implement the interfaces in `src/lib/data/repositories.ts` against your API/DB
   (e.g. `ApiCarRepository` calling `/api/cars`, or Prisma/Supabase).
2. Swap the instances in `src/lib/data/index.ts`.
3. Replace the demo admin gate with real auth and server-side authorization; add server actions/route handlers.
4. Move cart/favorites to cookies or user profiles via `ShopperStateRepository`.
5. Render car/part pages on the server from the DB for full SEO of admin-created items.
# NOIR-MOTORS
