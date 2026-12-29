import { Link, useLocation } from "react-router";
import { AskBar } from "../components/AskBar";
import { Daylight } from "../components/Daylight";
import { Gallery } from "../components/Gallery";
import { HomesMap } from "../components/HomesMap";
import { InquiryForm } from "../components/InquiryForm";
import { PropertyCard } from "../components/PropertyCard";
import { area, byId, euro, properties, related } from "../data/properties";
import { site } from "../data/site";
import { pageMeta } from "../lib/meta";

const find = (pathname: string) => byId(pathname.replace(/\/$/, "").split("/").pop()) ?? properties[0];

export function meta({ location }: { location: { pathname: string } }) {
  const p = find(location.pathname);
  return [
    ...pageMeta(`${p.name}, ${p.place} | Lumière Estates`, p.summary, `/properties/${p.id}`),
    ...(site.url
      ? [{
          "script:ld+json": {
            "@context": "https://schema.org", "@type": "BreadcrumbList",
            itemListElement: [["Properties", "/properties"], [p.name, `/properties/${p.id}`]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + path })),
          },
        }]
      : []),
  ];
}

export default function PropertyPage() {
  const p = find(useLocation().pathname);
  const [lat, lon, zoom] = p.map;
  const facts = [
    ["Type", p.type], ["Bedrooms", p.beds], ["Bathrooms", p.baths], ["Living area", area(p.area)],
    ...(p.land ? [["Outside", p.land]] : []), ["Building", p.built], ["Faces", p.aspect],
  ];
  return (
    <article key={p.id}>
      <header className="wrap home-head">
        <p><Link to="/properties" viewTransition className="link">All properties</Link></p>
        <h1>{p.name}</h1>
        <div>
          <p>{p.place}, {p.country}</p>
          <p className="home-price">{euro(p.price)} <span>sample price</span></p>
        </div>
      </header>

      <Gallery name={p.name} images={p.gallery} />

      <dl className="wrap home-key" aria-label="At a glance">
        {[["Bedrooms", p.beds], ["Bathrooms", p.baths], ["Living area", area(p.area)], ["Faces", p.aspect]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>

      <section className="wrap grid home-about" aria-labelledby="about">
        <div className="home-text">
          <h2 id="about" className="home-summary">{p.summary}</h2>
          {p.description.map((d) => <p key={d}>{d}</p>)}
        </div>
        <div className="home-facts">
          <h2 className="visually-hidden">Specifications</h2>
          <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <h3>Also here</h3>
          <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
      </section>

      <Daylight property={p} />

      <section className="wrap grid home-place" aria-labelledby="place">
        <h2 id="place" className="display">{p.place}, {p.region}</h2>
        <div>
          {p.location.map((l) => <p key={l}>{l}</p>)}
          <p>The exact address is shared before a visit.</p>
          <a className="link" href={`https://www.openstreetmap.org/#map=${zoom}/${lat}/${lon}`} target="_blank" rel="noreferrer">See the area on a map</a>
        </div>
        <HomesMap country={p.country} home={p.id} />
      </section>

      <section className="invite" aria-labelledby="ask">
        <div className="wrap grid">
          <div className="invite-text">
            <h2 id="ask" className="display">Ask about {p.name}</h2>
            <p>Plans, running costs, or a visit at the hour you would most like to see it.</p>
          </div>
          <InquiryForm property={p} />
        </div>
      </section>

      <section className="wrap related" aria-labelledby="related">
        <h2 id="related" className="display">You may also like</h2>
        <div className="grid">
          {related(p).map((o) => <PropertyCard key={o.id} property={o} morph={false} mark={false} sizes="(min-width: 768px) 32vw, 100vw" />)}
        </div>
      </section>
      <AskBar property={p} />
    </article>
  );
}
