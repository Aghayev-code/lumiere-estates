import type { Config } from "@react-router/dev/config";
import { properties } from "./app/data/properties";

// Every route is written out as real HTML at build time; no server is needed.
export default {
  ssr: false,
  basename: process.env.SITE_BASE ?? "/",
  prerender: ["/", "/properties", ...properties.map((p) => `/properties/${p.id}`), "/about", "/contact", "/404"],
} satisfies Config;
