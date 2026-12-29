import { useEffect, useState } from "react";
import { type Property, euro } from "../data/properties";

/** On a phone, the price and the way to ask stay within reach between the title and the form. */
export function AskBar({ property: p }: { property: Property }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const head = document.querySelector(".home-head")!, form = document.querySelector(".invite")!;
    let frame = 0;
    const read = () => {
      frame = 0;
      setShown(head.getBoundingClientRect().bottom < 0 && form.getBoundingClientRect().top > innerHeight * 0.8);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(read); };
    addEventListener("scroll", onScroll, { passive: true });
    read();
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [p.id]);
  return (
    <div className="ask-bar" data-shown={shown} inert={!shown}>
      <p><span>{p.name}</span><span className="home-price">{euro(p.price)}</span></p>
      <a className="button" href="#ask">Ask about it</a>
    </div>
  );
}
