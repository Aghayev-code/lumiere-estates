// Draws the coastlines used on the site: five countries into app/data/map.json, their neighbours into public/map.svg. Run `npm run map` after changing this file.
// Source: Natural Earth 1:50m (public domain), through the world-atlas package.
import { readFileSync, writeFileSync } from "node:fs";
import { geoConicConformal, geoPath } from "d3-geo";
import { feature } from "topojson-client";

const world = JSON.parse(readFileSync("node_modules/world-atlas/countries-50m.json"));
const width = 1000, height = 640;
const view = { type: "MultiPoint", coordinates: [[-10.5, 36], [-9, 47.5], [27.5, 46], [27, 35.2], [8, 48.5]] };
const projection = geoConicConformal().parallels([37, 47]).rotate([-9, 0]).fitExtent([[20, 20], [width - 20, height - 20]], view);
projection.clipExtent([[-10, -10], [width + 10, height + 10]]);

/** Rounds to half a unit, drops points that no longer move, and leaves out islets too small to see. */
const tidy = (d, step = 1.8, least = 6) =>
  d.split("M").filter(Boolean).map((ring) => {
    const pts = ring.replace("Z", "").split("L").map((p) => p.split(",").map(Number));
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    if ((Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys)) < least) return "";
    const out = [];
    for (const [x, y] of pts) {
      const q = [Math.round(x * 2) / 2, Math.round(y * 2) / 2];
      const last = out.at(-1);
      if (!last || Math.hypot(q[0] - last[0], q[1] - last[1]) >= step) out.push(q);
    }
    return out.length < 3 ? "" : `M${out.map((p) => p.join(" ")).join("L")}Z`;
  }).join("");

const path = geoPath(projection);
const named = ["France", "Greece", "Italy", "Portugal", "Spain"];
const shapes = feature(world, world.objects.countries).features;
const draw = (f) => tidy(path(f) ?? "");
const countries = Object.fromEntries(named.map((n) => [n, draw(shapes.find((f) => f.properties.name === n))]));
const others = shapes.filter((f) => !named.includes(f.properties.name)).map((f) => tidy(path(f) ?? "", 3, 80)).join("");

// The homes, read from the same file the site uses.
const source = readFileSync("app/data/properties.ts", "utf8");
const homes = Object.fromEntries([...source.matchAll(/id: "([^"]+)"[\s\S]*?map: \[([-\d.]+), ([-\d.]+)/g)].map(([, id, lat, lon]) => [id, projection([+lon, +lat]).map((n) => Math.round(n * 10) / 10)]));

writeFileSync("app/data/map.json", JSON.stringify({ width, height, countries, homes }) + "\n");
writeFileSync("public/map.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><path d="${others}" fill="none" stroke="#c9c2b1"/></svg>\n`);
console.log(Object.entries(countries).map(([k, v]) => `${k} ${v.length}`).join(", "), "others", others.length, homes);
