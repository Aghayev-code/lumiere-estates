import type { FormEvent } from "react";
import { useNavigate } from "react-router";
import { filterKeys, filters, toQuery } from "../data/filters";

/** Works as a plain form before scripts load, and as an in-page move afterwards. */
export function SearchForm() {
  const navigate = useNavigate();
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    navigate(`/properties${toQuery(Object.fromEntries(filterKeys.map((k) => [k, String(data.get(k))])))}`, { viewTransition: true });
  };
  return (
    <form className="search" role="search" aria-label="Find a home" action={`${import.meta.env.BASE_URL}properties`} onSubmit={onSubmit}>
      {filterKeys.map((k) => (
        <div key={k} className="search-field">
          <label htmlFor={`search-${k}`}>{filters[k].name}</label>
          <select id={`search-${k}`} name={k} defaultValue="">
            <option value="">{filters[k].any.label}</option>
            {filters[k].options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      ))}
      <button type="submit" className="button">Search homes</button>
    </form>
  );
}
