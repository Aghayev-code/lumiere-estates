import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router";
import { type Choice, find, toQuery } from "../data/filters";
import { Sentence } from "./Sentence";

/** Works as a plain form before scripts load, and as an in-page move afterwards. Counts the homes while choosing. */
export function SearchForm() {
  const navigate = useNavigate();
  const [choice, setChoice] = useState<Choice>({});
  const count = find(choice).length;
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/properties${toQuery(choice)}`, { viewTransition: true });
  };
  return (
    <form className="search" role="search" aria-label="Find a home" action={`${import.meta.env.BASE_URL}properties`} onSubmit={onSubmit}>
      <Sentence choice={choice} onPick={(k, value) => setChoice((c) => ({ ...c, [k]: value }))} />
      <div className="search-go">
        <p role="status">{count === 0 ? "No home fits all three yet" : count === 1 ? "1 home fits" : `${count} homes fit`}</p>
        <button type="submit" className="button">Search homes</button>
      </div>
    </form>
  );
}
