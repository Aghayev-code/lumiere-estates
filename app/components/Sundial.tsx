import { type PointerEvent, useEffect, useState } from "react";
import { shadowAt, sunInParis } from "../lib/sun";

/** The viewer stands to the south-west, so that the upright blade is seen from its side. */
const R = 250, TILT = 0.5, TURN = 38;
/** A point on the plate: degrees from north, share of the radius, height above it. */
const at = (angle: number, share: number, lift = 0) => {
  const a = ((angle + TURN) * Math.PI) / 180;
  return `${(300 + R * share * Math.sin(a)).toFixed(1)} ${(210 - R * share * Math.cos(a) * TILT - lift).toFixed(1)}`;
};
const hours = Array.from({ length: 15 }, (_, i) => i + 5);
const ring = (share: number, drop = 0) => ({ cx: 300, cy: 210 + drop, rx: R * share, ry: R * share * TILT });

/** A level sundial in one line weight. Its shadow is where the sun is in Paris now; a pointer can move the hour. */
export function Sundial() {
  // Unknown while pre-rendering, when the dial rests at ten.
  const [sun, setSun] = useState<ReturnType<typeof sunInParis>>();
  const [held, setHeld] = useState<number>();
  useEffect(() => {
    const tick = () => setSun(sunInParis(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  const follow = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 600 - 300, y = (210 - ((e.clientY - box.top) / box.height) * 360) / TILT;
    const angle = (((Math.atan2(x, y) * 180) / Math.PI - TURN + 540) % 360) - 180;
    const near = hours.reduce((a, b) => (Math.abs(shadowAt(b) - angle) < Math.abs(shadowAt(a) - angle) ? b : a));
    // Between the two hour lines on either side of the pointer.
    const next = Math.min(19, Math.max(5, shadowAt(near) < angle ? near + 1 : near - 1));
    const span = shadowAt(next) - shadowAt(near);
    setHeld(span ? near + (next - near) * Math.min(1, Math.max(0, (angle - shadowAt(near)) / span)) : near);
  };

  const hour = held ?? sun?.solar ?? 10;
  const lit = held !== undefined || (sun?.up ?? true);
  const shadow = shadowAt(hour);
  return (
    <figure className="sundial">
      <svg viewBox="0 0 600 360" aria-hidden="true" onPointerMove={follow} onPointerLeave={() => setHeld(undefined)} onPointerCancel={() => setHeld(undefined)}>
        <path d={`M${300 - R} 210v22A${R} ${R * TILT} 0 0 0 ${300 + R} 232v-22`} />
        <ellipse {...ring(1)} className="sundial-plate" />
        <ellipse {...ring(0.86)} />
        {hours.map((h) => <path key={h} d={`M${at(shadowAt(h), h % 3 ? 0.78 : 0.6)}L${at(shadowAt(h), 0.86)}`} />)}
        {lit && <path d={`M${at(0, 0)}L${at(0, 0.42)}L${at(shadow, 0.84)}Z`} className="sundial-shadow" />}
        {lit && <path d={`M${at(0, 0)}L${at(shadow, 0.84)}`} className="sundial-edge" />}
        <path d={`M${at(0, 0)}L${at(0, 0.42, 128)}L${at(0, 0.42)}Z`} className="sundial-style" />
      </svg>
      <figcaption>
        {!sun ? "\u00a0" : sun.up ? `It is ${sun.time} in Paris, and the shadow is where you see it. The sun sets at about ${sun.sunset}.` : `It is ${sun.time} in Paris and the sun is down. It rises at about ${sun.sunrise}.`}
      </figcaption>
    </figure>
  );
}
