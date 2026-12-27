import { useSearchParams } from "react-router";
import { PropertyCard } from "../components/PropertyCard";
import { type Choice, type FilterKey, filterKeys, filters, find, readChoice, toQuery } from "../data/filters";
import { pageMeta } from "../lib/meta";
import { useHydrated } from "../lib/useHydrated";

export const meta = () =>
  pageMeta("Properties | Lumière Estates", "Eight sample homes in France, Italy, Spain, Portugal and Greece. Filter by type, location and price.", "/properties");

export default function Properties() {
  const [params, setParams] = useSearchParams();
  // The pre-rendered page lists every home; the address is applied once scripts run.
  const choice: Choice = useHydrated() ? readChoice(params) : {};
  const homes = find(choice);
  const active = filterKeys.filter((k) => choice[k]);
  const apply = (next: Choice) => setParams(new URLSearchParams(toQuery(next)), { preventScrollReset: true });
  const set = (k: FilterKey, value: string) => apply({ ...choice, [k]: value });

  // With no result, offer each single filter whose removal brings homes back.
  const ways = active.map((k) => ({ k, homes: find({ ...choice, [k]: undefined }) })).filter((w) => w.homes.length);

  return (
    <>
      <section className="wrap listing-head">
        <h1 className="visually-hidden">Properties</h1>
        <form className="sentence" aria-label="Filter homes" onSubmit={(e) => e.preventDefault()}>
          <span>Show me </span>
          {filterKeys.map((k) => {
            const { any, options, name } = filters[k];
            return (
              <span key={k} className="pick">
                <span aria-hidden="true">{options.find((o) => o.value === choice[k])?.phrase ?? any.phrase}</span>
                <select aria-label={name} value={choice[k] ?? ""} onChange={(e) => set(k, e.target.value)}>
                  <option value="">{any.label}</option>
                  {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </span>
            );
          })}
        </form>
        <div className="listing-count">
          <p role="status">{homes.length === 1 ? "1 home" : `${homes.length} homes`}. All homes and prices are samples.</p>
          {active.length > 0 && <button type="button" className="link" onClick={() => apply({})}>Clear filters</button>}
        </div>
      </section>

      {homes.length ? (
        <ul key={toQuery(choice)} className="wrap grid listing">
          {homes.map((p) => <li key={p.id}><PropertyCard property={p} heading="h2" sizes="(min-width: 768px) 55vw, 100vw" /></li>)}
        </ul>
      ) : (
        <div className="wrap listing-empty">
          <h2 className="display">Nothing matches all three</h2>
          <p>We keep a small list. Try changing one thing:</p>
          <ul>
            {ways.map(({ k, homes: h }) => (
              <li key={k}><button type="button" className="link" onClick={() => set(k, "")}>{filters[k].any.label} ({h.length} {h.length === 1 ? "home" : "homes"})</button></li>
            ))}
            <li><button type="button" className="link" onClick={() => apply({})}>Show every home</button></li>
          </ul>
        </div>
      )}
    </>
  );
}
