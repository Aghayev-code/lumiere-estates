const rad = Math.PI / 180;
/** Paris, where the office is. */
const LAT = 48.857 * rad, LON = 2.312;

/** Solar time, sunrise and sunset, to within about two minutes. */
export function sunInParis(now: Date) {
  const start = Date.UTC(now.getUTCFullYear(), 0, 1);
  const day = (now.getTime() - start) / 864e5;
  const b = ((day - 80) / 365.24) * 2 * Math.PI;
  const equation = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b); // minutes
  const declination = 23.44 * rad * Math.sin(b);
  const offset = LON * 4 + equation; // minutes from UTC to solar time
  const solar = ((now.getUTCHours() * 60 + now.getUTCMinutes() + offset) / 60 + 24) % 24;
  const half = Math.acos((Math.sin(-0.833 * rad) - Math.sin(LAT) * Math.sin(declination)) / (Math.cos(LAT) * Math.cos(declination))) / rad / 15;
  const midnight = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const clock = (d: Date) => new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", hour: "numeric", minute: "2-digit" }).format(d).replace(/^0/, "");
  const at = (hours: number) => clock(new Date(midnight + (hours * 60 - offset) * 6e4));
  return { solar, up: Math.abs(solar - 12) < half, time: clock(now), sunrise: at(12 - half), sunset: at(12 + half) };
}

/** The angle of the shadow on a level dial, in degrees from north, positive towards the east. */
export const shadowAt = (solar: number) => {
  const h = (solar - 12) * 15 * rad;
  return Math.atan2(Math.sin(LAT) * Math.sin(h), Math.cos(h)) / rad;
};
