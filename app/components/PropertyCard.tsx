import { Link, useViewTransitionState } from "react-router";
import { type Property, area, euro } from "../data/properties";
import { Photo } from "./Photo";
import { SunMark } from "./SunMark";

type Props = { property: Property; sizes: string; settle?: boolean; heading?: "h2" | "h3"; morph?: boolean; mark?: boolean; className?: string; children?: React.ReactNode };

export function PropertyCard({ property: p, sizes, settle, heading: H = "h3", morph = true, mark = true, className = "", children }: Props) {
  const to = `/properties/${p.id}`;
  const moving = useViewTransitionState(to);
  return (
    <article className={`card ${className}`}>
      <Photo name={p.cover} sizes={sizes} settle={settle} style={morph && moving ? { viewTransitionName: "home-photo" } : undefined} />
      <div className="card-text">
        <div>
          <H className="card-name"><Link to={to} viewTransition>{p.name}</Link></H>
          <p>{p.type} in {p.place}, {p.country}</p>
          {children}
        </div>
        <div className="card-facts">
          <p className="card-price">{euro(p.price)}</p>
          <p>{p.beds} bedrooms, {area(p.area)}</p>
        </div>
        {mark && <SunMark property={p} />}
      </div>
    </article>
  );
}
