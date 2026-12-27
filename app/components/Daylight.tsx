import { useState } from "react";
import type { Property } from "../data/properties";

const FIRST = 6, LAST = 21, R = 260;
const point = (hour: number, r = R) => {
  const a = Math.PI * (1 - (hour - FIRST) / (LAST - FIRST));
  return [300 + r * Math.cos(a), 290 - r * Math.sin(a)].map((n) => n.toFixed(1)).join(" ");
};
const arc = (from: number, to: number) => `M${point(from)} A${R} ${R} 0 0 1 ${point(to)}`;

/** The day in one home: move the sun and read what it reaches. */
export function Daylight({ property: p }: { property: Property }) {
  const [hour, setHour] = useState(p.best);
  const now = p.day.findLast((d) => d.from <= hour) ?? p.day[0];
  const [cx, cy] = point(hour).split(" ");
  const inside = hour >= p.sun[0] && hour <= p.sun[1];
  return (
    <section className="daylight" aria-labelledby="daylight">
      <div className="wrap grid">
        <div className="daylight-text">
          <h2 id="daylight" className="display">The light through the day</h2>
          <p>{p.name} faces {p.aspect.toLowerCase()}. The main rooms have direct sun from about {p.sun[0]}:00 to {p.sun[1]}:00 in summer. We suggest a visit at {p.best}:00.</p>
        </div>
        <div className="daylight-dial">
          <svg viewBox="0 0 600 312" aria-hidden="true">
            <path d={arc(FIRST, LAST)} className="dial-arc" />
            <path d={arc(p.sun[0], p.sun[1])} className="dial-sun" />
            <path d="M0 290 H600" className="dial-ground" />
            <circle cx={cx} cy={cy} r="22" className={inside ? "dial-disc" : "dial-disc dial-away"} />
          </svg>
          <p className="dial-hour">{hour}:00</p>
          <p className="dial-text">{now.text}</p>
          <label htmlFor="hour">Move through the day</label>
          <input id="hour" type="range" min={FIRST} max={LAST} step={1} value={hour} aria-valuetext={`${hour}:00. ${now.text}`} onChange={(e) => setHour(Number(e.target.value))} />
          <div className="dial-ends" aria-hidden="true"><span>{FIRST}:00</span><span>{LAST}:00</span></div>
        </div>
      </div>
    </section>
  );
}
