import { type KeyboardEvent, type RefObject, useCallback, useEffect, useRef, useState } from "react";
import { Photo, photo } from "./Photo";

const behavior = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth") as ScrollBehavior;

/** "auto", the default, counts as none. */
const inset = (list: Element) => parseFloat(getComputedStyle(list).scrollPaddingLeft) || 0;

/** A native scroller with a current position. Swiping, trackpads and keys all move the same thing. */
function useScroller(ref: RefObject<HTMLUListElement | null>, count: number) {
  const [current, setCurrent] = useState(0);
  const target = useRef(0);

  const go = useCallback((i: number, how: ScrollBehavior = behavior()) => {
    const list = ref.current;
    const item = list?.children[Math.max(0, Math.min(count - 1, i))] as HTMLElement | undefined;
    if (!list || !item) return;
    target.current = Math.max(0, Math.min(count - 1, i));
    setCurrent(target.current);
    list.scrollTo({ left: item.offsetLeft - inset(list), behavior: how });
  }, [ref, count]);

  // Follows the reader's own scrolling, once it has settled.
  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    let timer = 0;
    const settle = () => {
      const pad = inset(list);
      const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
      const lefts = [...list.children].map((c) => Math.abs((c as HTMLElement).offsetLeft - pad - list.scrollLeft));
      const nearest = lefts.indexOf(Math.min(...lefts));
      // Several short items can share the last position; then the chosen one stands.
      const next = atEnd && list.scrollLeft > 2 ? Math.max(nearest, target.current) : nearest;
      target.current = next;
      setCurrent(next);
    };
    const onScroll = () => { clearTimeout(timer); timer = window.setTimeout(settle, 120); };
    list.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(timer); list.removeEventListener("scroll", onScroll); };
  }, [ref]);

  const onKeyDown = (e: KeyboardEvent) => {
    const to = { ArrowRight: target.current + 1, ArrowLeft: target.current - 1, Home: 0, End: count - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go(to);
  };
  return { current, go, onKeyDown };
}

function Controls({ current, count, go }: { current: number; count: number; go: (i: number) => void }) {
  return (
    <div className="gallery-controls">
      <button type="button" onClick={() => go(current - 1)} disabled={current === 0}>Previous</button>
      <p aria-live="polite"><span className="visually-hidden">Photograph </span>{current + 1} of {count}</p>
      <button type="button" onClick={() => go(current + 1)} disabled={current === count - 1}>Next</button>
    </div>
  );
}

export function Gallery({ name, images }: { name: string; images: string[] }) {
  const strip = useRef<HTMLUListElement>(null);
  const full = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const small = useScroller(strip, images.length);
  const large = useScroller(full, images.length);

  const enlarge = (i: number) => {
    dialog.current?.showModal();
    setOpen(true);
    large.go(i, "instant");
  };

  return (
    <section className="gallery" aria-label={`Photographs of ${name}`}>
      <ul ref={strip} className="gallery-strip" onKeyDown={small.onKeyDown}>
        {images.map((image, i) => (
          <li key={image} style={{ aspectRatio: photo(image).ratio }}>
            <button type="button" onClick={() => enlarge(i)}>
              <span className="visually-hidden">Enlarge photograph {i + 1}: </span>
              <Photo name={image} sizes="(min-width: 768px) 80vw, 100vw" priority={i === 0} phone={image === "lumiere-villa-solenne-hero-dusk-16x9" ? "lumiere-villa-solenne-hero-dusk-2x3" : undefined} style={i === 0 ? { viewTransitionName: "home-photo" } : undefined} />
            </button>
          </li>
        ))}
      </ul>
      <div className="wrap"><Controls current={small.current} count={images.length} go={small.go} /></div>

      <dialog ref={dialog} className="viewer" aria-label={`Photographs of ${name}, full screen`} onKeyDown={large.onKeyDown} onClose={() => { setOpen(false); small.go(large.current, "instant"); }}>
        <div className="viewer-top">
          <p>{photo(images[large.current]).alt}</p>
          <button type="button" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <ul ref={full} className="viewer-strip">
          {images.map((image) => <li key={image}>{open && <Photo name={image} sizes="100vw" priority style={{ "--ratio": photo(image).ratio } as React.CSSProperties} />}</li>)}
        </ul>
        <Controls current={large.current} count={images.length} go={large.go} />
      </dialog>
    </section>
  );
}
