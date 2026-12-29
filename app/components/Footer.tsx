import { Link } from "react-router";
import { properties } from "../data/properties";
import { pages, site } from "../data/site";

export const Footer = () => (
  <footer className="footer">
    <div className="wrap grid">
      <p className="footer-name">{site.name}</p>
      <nav aria-label="Pages">
        <ul>{[{ to: "/", label: "Home" }, ...pages].map((p) => <li key={p.to}><Link to={p.to} viewTransition>{p.label}</Link></li>)}</ul>
      </nav>
      <nav className="footer-homes" aria-label="Homes">
        <ul>{properties.map((p) => <li key={p.id}><Link to={`/properties/${p.id}`} viewTransition>{p.name}<span>{p.place}</span></Link></li>)}</ul>
      </nav>
      <address>
        {site.office.map((l) => <span key={l}>{l}</span>)}
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a href={`tel:${site.phone.replace(/ /g, "")}`}>{site.phone}</a>
      </address>
      <p className="footer-note">Lumière Estates is a fictional agency, designed and built by Craftlane Studio as a portfolio project. Its homes, prices, people and contact details are samples.</p>
    </div>
  </footer>
);
