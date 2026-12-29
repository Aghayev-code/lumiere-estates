import { useRef } from "react";
import { Link } from "react-router";
import { InquiryForm } from "../components/InquiryForm";
import { Photo } from "../components/Photo";
import { Places } from "../components/Places";
import { PropertyCard } from "../components/PropertyCard";
import { SearchForm } from "../components/SearchForm";
import { byId, properties } from "../data/properties";
import { site } from "../data/site";
import { pageMeta } from "../lib/meta";
import { useMotion } from "../lib/motion";

export const meta = () =>
  pageMeta("Lumière Estates | Exceptional homes, chosen for their light", "Villas, penthouses, estates and townhouses in France, Italy, Spain, Portugal and Greece, each described by its architecture and its light.", "/");

const [solenne, ondara, aurelio, torrebianca] = ["villa-solenne", "casa-ondara", "penthouse-aurelio", "masseria-torrebianca"].map((id) => byId(id)!);

/** The room is dark until the page brings the light to it. */
function Plaster() {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(ref, "(min-width: 1px)", (gsap, root) => {
    gsap.fromTo(".plaster-night", { opacity: 0.72 }, { opacity: 0, ease: "none", scrollTrigger: { trigger: root, start: "top 90%", end: "center 55%", scrub: true } });
  });
  return (
    <div ref={ref} className="plaster">
      <Photo name="lumiere-light-on-plaster-4x5" sizes="(min-width: 768px) 34vw, 80vw" />
      <div className="plaster-night" />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <Photo name="lumiere-villa-solenne-hero-dusk-16x9" phone="lumiere-villa-solenne-hero-dusk-2x3" sizes="100vw" priority />
        <div className="wrap hero-copy"><h1>Spaces That Define Exceptional Living.</h1></div>
        <SearchForm />
      </section>

      <section className="wrap grid intro" aria-labelledby="intro">
        <h2 id="intro" className="display">We look at the light first</h2>
        <div className="intro-text">
          <p className="lead">Floor area tells you how big a house is. It does not tell you where you will sit in the morning.</p>
          <p>So we visit every home at different hours, and write down which way it faces, when the sun arrives and what it reaches. You will find that beside the price and the plans, because it is what people remember after they move in.</p>
          <Link to="/about" viewTransition className="link">How we work</Link>
        </div>
        <Plaster />
      </section>

      <section className="featured" aria-labelledby="featured">
        <div className="wrap featured-head">
          <h2 id="featured" className="display">Homes to see now</h2>
          <Link to="/properties" viewTransition className="link">See all {properties.length} homes</Link>
        </div>
        <PropertyCard property={solenne} sizes="(min-width: 768px) 75vw, 130vw" className="card-lead" settle><p className="card-summary">{solenne.summary}</p></PropertyCard>
        <div className="featured-pair" role="group" aria-label="Two more homes" tabIndex={0}>
          <PropertyCard property={ondara} sizes="(min-width: 768px) 40vw, 100vw" />
          <PropertyCard property={aurelio} sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
        <PropertyCard property={torrebianca} sizes="100vw" className="card-wide" settle />
      </section>

      <section className="places" aria-labelledby="places">
        <Photo name="lumiere-coastline-aerial-16x9" sizes="(max-width: 767px) 180vw, 100vw" settle />
        <div className="wrap"><h2 id="places" className="display">Where we work</h2></div>
        <Places />
      </section>

      <section className="wrap grid philosophy" aria-labelledby="philosophy">
        <Photo name="lumiere-casa-ondara-concrete-oak-detail-4x5" sizes="(min-width: 768px) 42vw, 100vw" />
        <div>
          <h2 id="philosophy" className="display">Few homes, known well</h2>
          <p className="lead">We would rather show you three houses than thirty.</p>
          <p>We take on a home when we understand it: who drew it, what it is made of, how it has aged and what it will ask of its next owner. If something needs work, we say so on the first visit.</p>
        </div>
      </section>

      <section className="invite" aria-labelledby="invite">
        <div className="wrap grid">
          <div className="invite-text">
            <h2 id="invite" className="display">Tell us how you want to live</h2>
            <p>Describe the rooms, the place or simply the time of day you like best. We will suggest where to begin.</p>
            <address>
              <a className="link" href={`mailto:${site.email}`}>{site.email}</a>
              <a className="link" href={`tel:${site.phone.replace(/ /g, "")}`}>{site.phone}</a>
            </address>
          </div>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
