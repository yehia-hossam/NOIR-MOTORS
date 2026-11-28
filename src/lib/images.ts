/**
 * Central image registry. All seed imagery goes through `u()`.
 * To replace images: edit the IDs below, point `u()` at your own CDN,
 * or change images per item in Admin. Broken URLs fall back to a branded
 * placeholder (see SafeImage), so the UI never shows a broken image icon.
 * NOTE: Unsplash IDs are best-effort and were NOT verified at build time.
 */
const u = (id: string, w = 1600): string =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMG = {
  gclass: u("photo-1520031441872-265e4ff70366"),
  porsche: u("photo-1503376780353-7e6692767b70"),
  ferrari: u("photo-1583121274602-3e2820c69888"),
  lambo: u("photo-1544636331-e26879cd4d9b"),
  merc: u("photo-1618843479313-40f8afb4b4d8"),
  bmw: u("photo-1555215695-3004980ad54e"),
  classic: u("photo-1552519507-da3b142c6e3d"),
  mustang: u("photo-1494976388531-d1058494cdd8"),
  gt: u("photo-1580273916550-e323be2ae537"),
  suv: u("photo-1519641471654-76ce0107ad1b"),
  coupe: u("photo-1492144534655-ae79c964c9d7"),
  sedan: u("photo-1606664515524-ed2f786a0bd6"),
  garage: u("photo-1486262715619-67b85e0b08d3", 900),
  wheel: u("photo-1489824904134-891ab64532f1", 900),
  engine: u("photo-1530046339160-ce3e530c7d2f", 900),
  tire: u("photo-1558618666-fcd25c85cd64", 900),
  interior: u("photo-1503736334956-4c8f8e92946d", 900),
  detail: u("photo-1551522435-a13afa10f103", 900),
  night: u("photo-1493238792000-8113da705763", 900),
  road: u("photo-1511919884226-fd3cad34687c", 900),
};
