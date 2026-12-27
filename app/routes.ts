import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { properties } from "./data/properties";

export default [
  index("routes/home.tsx"),
  route("properties", "routes/properties.tsx"),
  // Homes are listed one by one so that any other address is a real 404.
  ...properties.map((p) => route(`properties/${p.id}`, "routes/property.tsx", { id: p.id })),
  route("about", "routes/about.tsx"),
  route("contact", "routes/contact.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
