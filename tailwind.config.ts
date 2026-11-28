import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F5F3EF",
        sand: "#EBE7DF",
        noir: "#101010",
        graphite: "#171717",
        charcoal: "#242424",
        champagne: "#B9A17B",
        muted: "#777777",
      },
      fontFamily: { sans: ["var(--font-plex)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
