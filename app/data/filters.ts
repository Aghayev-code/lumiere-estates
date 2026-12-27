import { type Property, properties } from "./properties";

type Option = { value: string; label: string; phrase: string; test: (p: Property) => boolean };
const slug = (s: string) => s.toLowerCase();
const plural: Record<Property["type"], string> = { Villa: "villas", Penthouse: "penthouses", Estate: "estates", Townhouse: "townhouses" };

export const countries = [...new Set(properties.map((p) => p.country))].sort();

/** `label` is used in the search form, `phrase` in the sentence on the Properties page. */
export const filters = {
  type: {
    name: "Type", any: { label: "Any type", phrase: "every home" },
    options: Object.entries(plural).map(([t, many]): Option => ({ value: slug(t), label: many[0].toUpperCase() + many.slice(1), phrase: many, test: (p) => p.type === t })),
  },
  location: {
    name: "Location", any: { label: "Anywhere", phrase: "anywhere" },
    options: countries.map((c): Option => ({ value: slug(c), label: c, phrase: `in ${c}`, test: (p) => p.country === c })),
  },
  price: {
    name: "Price", any: { label: "Any price", phrase: "at any price" },
    options: [
      { value: "under-7m", label: "Under €7 million", phrase: "under €7 million", test: (p) => p.price < 7e6 },
      { value: "7m-10m", label: "€7 to 10 million", phrase: "from €7 to 10 million", test: (p) => p.price >= 7e6 && p.price <= 10e6 },
      { value: "over-10m", label: "Over €10 million", phrase: "over €10 million", test: (p) => p.price > 10e6 },
    ] as Option[],
  },
};
export type FilterKey = keyof typeof filters;
export const filterKeys = Object.keys(filters) as FilterKey[];
export type Choice = Partial<Record<FilterKey, string>>;

export const find = (choice: Choice) =>
  properties.filter((p) => filterKeys.every((k) => filters[k].options.find((o) => o.value === choice[k])?.test(p) ?? true));

/** Keeps only values that exist, so a mistyped address shows everything. */
export const readChoice = (params: URLSearchParams): Choice =>
  Object.fromEntries(filterKeys.map((k) => [k, params.get(k) ?? ""]).filter(([k, v]) => filters[k as FilterKey].options.some((o) => o.value === v)));

export const toQuery = (choice: Choice) => {
  const q = new URLSearchParams(Object.entries(choice).filter(([, v]) => v) as [string, string][]).toString();
  return q ? `?${q}` : "";
};
