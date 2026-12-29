import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { countries, toQuery } from "../data/filters";
import { properties } from "../data/properties";
import { HomesMap } from "./HomesMap";

/** Countries and the map answer each other: by pointer or keyboard, and by scrolling where there is no pointer. */
export function Places() {
  const list = useRef<HTMLUListElement>(null);
  const [chosen, setChosen] = useState<string>();

  useEffect(() => {
    const touch = matchMedia("(hover: none), (max-width: 899px)");
    let observer: IntersectionObserver | undefined;
    const follow = () => {
      observer?.disconnect();
      if (!touch.matches) return;
      // The row that crosses a line two thirds of the way down the screen, clear of the map above it.
      observer = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && setChosen((e.target as HTMLElement).dataset.country)),
        { rootMargin: "-66% 0px -33% 0px" },
      );
      [...list.current!.children].forEach((c) => observer!.observe(c));
    };
    follow();
    touch.addEventListener("change", follow);
    return () => { observer?.disconnect(); touch.removeEventListener("change", follow); };
  }, []);

  return (
    <div className="wrap places-body">
      <HomesMap country={chosen} />
      <ul ref={list}>
        {countries.map((c) => {
          const homes = properties.filter((p) => p.country === c);
          return (
            <li key={c} data-country={c} className={c === chosen ? "is-chosen" : undefined} onPointerEnter={(e) => e.pointerType === "mouse" && setChosen(c)} onFocus={() => setChosen(c)}>
              <Link to={`/properties${toQuery({ location: c.toLowerCase() })}`} viewTransition>
                <span className="places-country">{c}</span>
                <span>{homes.map((p) => p.place).join(", ")}</span>
                <span>{homes.length} {homes.length === 1 ? "home" : "homes"}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
