import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { pages, site } from "../data/site";
import { useReturning } from "../lib/motion";
import { Photo } from "./Photo";

export function Header({ overPhoto }: { overPhoto: boolean }) {
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const close = () => dialog.current?.close();
  useReturning(header, pathname);

  useEffect(close, [pathname]);

  // The panel belongs to small screens; close it if the window grows past them.
  useEffect(() => {
    const wide = matchMedia("(min-width: 768px)");
    const onChange = () => wide.matches && close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return (
    <header ref={header} className={`header ${overPhoto ? "header-over" : ""}`}>
      <Link to="/" viewTransition className="logo" aria-label={`${site.name}, home`}>{site.name}</Link>
      <nav className="header-nav" aria-label="Main">
        {pages.map((p) => <NavLink key={p.to} to={p.to} viewTransition>{p.label}</NavLink>)}
      </nav>
      <button type="button" className="menu-button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => { dialog.current?.showModal(); setOpen(true); }}>Menu</button>
      <dialog ref={dialog} id="mobile-menu" className="mobile-menu" aria-label="Main menu" onClose={() => setOpen(false)}>
        <Photo name="lumiere-light-on-plaster-4x5" sizes="100vw" decorative />
        <div className="mobile-top">
          <Link to="/" viewTransition className="logo" onClick={close}>{site.name}</Link>
          <button type="button" className="menu-button" onClick={close}>Close</button>
        </div>
        <nav aria-label="Main, small screens">
          {[{ to: "/", label: "Home" }, ...pages].map((p) => (
            <NavLink key={p.to} to={p.to} end={p.to === "/"} viewTransition onClick={close}>{p.label}</NavLink>
          ))}
        </nav>
        <p className="mobile-contact">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`tel:${site.phone.replace(/ /g, "")}`}>{site.phone}</a>
        </p>
      </dialog>
    </header>
  );
}
