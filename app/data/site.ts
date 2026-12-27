export const site = {
  name: "Lumière Estates",
  url: (import.meta.env?.VITE_SITE_URL ?? "").replace(/\/$/, ""),
  email: "hello@lumiere-estates.example",
  // From the range reserved in France for fiction.
  phone: "+33 1 99 00 42 17",
  office: ["7th arrondissement", "75007 Paris, France"],
  hours: "Monday to Friday, 9:00 to 18:30. Saturday by appointment.",
};

export const pages = [
  { to: "/properties", label: "Properties" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];
