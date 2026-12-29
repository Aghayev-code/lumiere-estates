import { Link } from "react-router";
import { Photo } from "../components/Photo";
import { Sundial } from "../components/Sundial";
import { pageMeta } from "../lib/meta";

export const meta = () =>
  pageMeta("About | Lumière Estates", "How Lumière Estates chooses homes, what it does for buyers and sellers, and who does the work.", "/about");

const services = [
  ["Buying", "We listen, shortlist a few homes and visit them with you, at the hours that matter. Then we stay until the keys are yours."],
  ["Selling", "We study the house, photograph it in its best light and describe it honestly. It is shown to people who are likely to love it."],
  ["Searching quietly", "If the right home is not for sale, we can look for it and make a discreet first approach on your behalf."],
  ["Caring for a house", "Introductions to architects, craftspeople and gardeners who know buildings like yours."],
];
const team = [
  ["Hélène Marchetti", "Founder", "Reads plans for pleasure. Makes the first visit to every home, always before breakfast."],
  ["Tomás Avelar", "Portugal and Spain", "Trained as an architect. Will tell you what a wall is made of by knocking on it."],
  ["Ilaria Conti", "Italy and Greece", "Looks after old houses and the families who are leaving them."],
  ["Bastien Roy", "Photography", "Waits. Most of our pictures are taken in the last twenty minutes of the visit."],
];

export default function About() {
  return (
    <>
      <header className="wrap page-head about-head"><h1>An agency that keeps a sundial’s hours</h1><Sundial /></header>
      <section className="grid about-story" aria-labelledby="story">
        <Photo name="lumiere-studio-office-3x2" sizes="(min-width: 768px) 66vw, 100vw" />
        <div>
          <h2 id="story" className="about-title">Our story</h2>
          <p>Lumière means light. The agency began with a simple irritation: every listing gave the number of rooms, and none said which of them was pleasant to be in.</p>
          <p>We started writing it down. Which way a house faces. When the sun reaches the kitchen. Where the evening ends. It turned out to be the most useful thing we could tell anyone.</p>
        </div>
      </section>
      <section className="stone" aria-labelledby="belief">
        <div className="wrap grid about-belief">
          <div>
            <h2 id="belief" className="display">A house should be described the way it is lived in</h2>
            <p>We look for homes with a clear idea behind them, whether they are three years old or three hundred. Good proportions, honest materials and a sensible relationship with the sun outlast any fashion.</p>
            <p>We say what is wrong as well as what is right. A house that needs a new roof can still be the best house on the list.</p>
          </div>
          <Photo name="lumiere-maison-verriere-staircase-detail-4x5" sizes="(min-width: 768px) 34vw, 80vw" />
        </div>
      </section>
      <section className="wrap grid about-services" aria-labelledby="services">
        <h2 id="services" className="display">What we do</h2>
        <dl>{services.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>
      <section className="charcoal" aria-labelledby="team">
        <div className="wrap about-team">
          <h2 id="team" className="display">The people</h2>
          <ul className="grid">
            {team.map(([name, role, text]) => <li key={name}><h3>{name}</h3><p>{role}</p><p>{text}</p></li>)}
          </ul>
          <p className="about-note">The people named here are fictional, like the agency. <Link to="/contact" viewTransition className="link">Get in touch</Link></p>
        </div>
      </section>
    </>
  );
}
