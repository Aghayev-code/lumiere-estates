import { type Choice, type FilterKey, filterKeys, filters } from "../data/filters";

/** The filters, read as a sentence: Show me [villas] [in France] [at any price]. Each choice is a native select. */
export function Sentence({ choice, onPick }: { choice: Choice; onPick: (key: FilterKey, value: string) => void }) {
  return (
    <p className="sentence">
      <span>Show me </span>
      {filterKeys.map((k) => {
        const { any, options, name } = filters[k];
        return (
          <span key={k} className="pick">
            <span aria-hidden="true">{options.find((o) => o.value === choice[k])?.phrase ?? any.phrase}</span>
            <select aria-label={name} name={k} value={choice[k] ?? ""} onChange={(e) => onPick(k, e.target.value)}>
              <option value="">{any.label}</option>
              {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </span>
        );
      })}
    </p>
  );
}
