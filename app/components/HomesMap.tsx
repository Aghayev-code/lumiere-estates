import { type CSSProperties, useRef } from "react";
import map from "../data/map.json";
import { properties } from "../data/properties";
import { useMotion } from "../lib/motion";

const countries = Object.entries(map.countries);
const homes = map.homes as unknown as Record<string, [number, number]>;

/** Which side of its point a name stands on, so that near neighbours stay legible. */
const side: Record<string, string> = { "casa-ondara": "below", "penthouse-aurelio": "above", "thalassa-house": "below", "villa-solenne": "left", "cobertura-tejo": "raised", "quinta-da-nevoa": "lowered" };

/** Where the homes are. The names beside it carry the same facts as text, so the drawing itself is silent. */
export function HomesMap({ country, home }: { country?: string; home?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  // Drawn once, the first time it is seen.
  useMotion(ref, "(min-width: 1px)", (gsap, root) => {
    if (root.getBoundingClientRect().top < innerHeight) return;
    gsap.timeline({ scrollTrigger: { trigger: root, start: "top 72%", once: true }, defaults: { ease: "power2.inOut" } })
      .fromTo(".map-line", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2, stagger: 0.12, clearProps: "strokeDashoffset" })
      .from(".map-fill", { opacity: 0, duration: 0.8 }, "-=0.7")
      .from(".map-pin", { scale: 0, duration: 0.5, stagger: 0.06, ease: "power3.out", clearProps: "transform" }, "<");
  });

  const shown = home ? properties.filter((p) => p.id === home) : properties;
  return (
    <div ref={ref} className="map" data-chosen={country} aria-hidden="true">
      <img src={`${import.meta.env.BASE_URL}map.svg`} width={map.width} height={map.height} alt="" loading="lazy" />
      <svg viewBox={`0 0 ${map.width} ${map.height}`}>
        {countries.map(([name, d]) => (
          <g key={name} className={name === country ? "is-chosen" : undefined}>
            <path d={d} className="map-fill" />
            <path d={d} className="map-line" pathLength={1} />
          </g>
        ))}
      </svg>
      {shown.map((p) => (
        <span key={p.id} className={`map-home ${p.country === country ? "is-chosen" : ""}`} data-side={home ? undefined : side[p.id]} style={{ "--x": homes[p.id][0] / map.width, "--y": homes[p.id][1] / map.height } as CSSProperties}>
          <i className="map-pin" />
          <b>{p.place}</b>
        </span>
      ))}
    </div>
  );
}
