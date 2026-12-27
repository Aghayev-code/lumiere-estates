import { InquiryForm } from "../components/InquiryForm";
import { Photo } from "../components/Photo";
import { site } from "../data/site";
import { pageMeta } from "../lib/meta";

export const meta = () => pageMeta("Contact | Lumière Estates", "Write to Lumière Estates about buying, selling or visiting a home.", "/contact");

export default function Contact() {
  return (
    <>
      <header className="wrap page-head"><h1>Come and talk to us</h1></header>
      <section className="wrap grid contact" aria-labelledby="write">
        <div className="contact-form">
          <h2 id="write" className="about-title">Write to us</h2>
          <InquiryForm />
        </div>
        <address className="contact-info">
          <dl>
            <div><dt>Email</dt><dd><a className="link" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt>Telephone</dt><dd><a className="link" href={`tel:${site.phone.replace(/ /g, "")}`}>{site.phone}</a></dd></div>
            <div><dt>Hours</dt><dd>{site.hours}</dd></div>
          </dl>
          <p>These details are samples, so nobody will answer.</p>
        </address>
      </section>
      <section className="stone contact-office" aria-labelledby="office">
        <Photo name="lumiere-studio-office-3x2" sizes="(min-width: 768px) 66vw, 100vw" />
        <div>
          <h2 id="office" className="display">The office</h2>
          <address>{site.office.map((l) => <span key={l}>{l}</span>)}</address>
          <p>One long table, one tall window that faces north. Visits are by appointment, so that someone who knows your homes is there.</p>
          <a className="link" href="https://www.openstreetmap.org/#map=14/48.8566/2.3120" target="_blank" rel="noreferrer">See the district on a map</a>
        </div>
      </section>
    </>
  );
}
