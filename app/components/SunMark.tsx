import type { Property } from "../data/properties";

const angle: Record<Property["aspect"], number> = { East: 90, "South-east": 135, South: 180, "South-west": 225, West: 270 };

/** A small compass: the bronze sector is the side the house faces. North is up. */
export function SunMark({ property }: { property: Property }) {
  return (
    <p className="sun-mark">
      <svg viewBox="-16 -16 32 32" width="30" height="30" aria-hidden="true">
        <circle r="14.5" fill="none" stroke="currentColor" />
        <path d="M0 0 L-8.6 -11.6 A14.5 14.5 0 0 1 8.6 -11.6 Z" className="sun-sector" transform={`rotate(${angle[property.aspect]})`} />
        <path d="M0 -14.5 V-10" stroke="currentColor" />
      </svg>
      <span>Faces {property.aspect.toLowerCase()}. {property.light === "All day" ? "Bright all day" : `Best in the ${property.light.toLowerCase()}`}</span>
    </p>
  );
}
