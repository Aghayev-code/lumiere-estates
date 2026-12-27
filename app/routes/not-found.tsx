import { Link } from "react-router";
import { pageMeta } from "../lib/meta";

export const meta = () => [...pageMeta("Page not found | Lumière Estates", "This page does not exist.", "/404"), { name: "robots", content: "noindex" }];

export default function NotFound() {
  return (
    <section className="wrap not-found">
      <h1 className="display">Nobody is home.</h1>
      <p>This page does not exist, or the house has been sold. Look through <Link className="link" to="/properties" viewTransition>all properties</Link> or go back to the <Link className="link" to="/" viewTransition>homepage</Link>.</p>
    </section>
  );
}
