// All homes, names, prices and details are fictional samples.
export type Light = "Morning" | "All day" | "Evening";
export type Property = {
  id: string; name: string; place: string; region: string; country: string;
  type: "Villa" | "Penthouse" | "Estate" | "Townhouse";
  price: number; beds: number; baths: number; area: number; land?: string; built: string;
  aspect: "East" | "South-east" | "South" | "South-west" | "West"; light: Light;
  /** The photograph used wherever the home is listed. */
  cover: string;
  gallery: string[];
  summary: string;
  description: string[];
  features: string[];
  /** What the sun reaches, from this hour until the next entry. */
  day: { from: number; text: string }[];
  /** Hours of direct sun in the main rooms, and the best hour to visit. */
  sun: [number, number]; best: number;
  location: string[];
  map: [number, number, number];
};

export const properties: Property[] = [
  {
    id: "villa-solenne", name: "Villa Solenne", place: "Cap Ferrat", region: "Côte d’Azur", country: "France", type: "Villa",
    price: 18_500_000, beds: 6, baths: 7, area: 780, land: "4,200 m² of garden", built: "Limestone, bronze and glass",
    aspect: "South-west", light: "Evening",
    cover: "lumiere-villa-solenne-terrace-3x2",
    gallery: ["lumiere-villa-solenne-hero-dusk-16x9", "lumiere-villa-solenne-terrace-3x2", "lumiere-villa-solenne-living-room-4x5"],
    summary: "Two storeys of pale stone on a headland, drawn long and low so that the sea is never out of sight.",
    description: [
      "The house is made of horizontals. Deep limestone roofs reach out over the terraces and keep the high summer sun off the glass, then let it in once it drops towards the water. Slim bronze frames slide away into the walls, and the living rooms become part of the garden.",
      "Four of the six bedrooms open to the sea. The two others look into the pines, and stay cool until noon. A dark-tiled pool runs the length of the lower terrace and holds the colour of the sky long after the sun has gone.",
    ],
    features: ["Infinity pool, 25 metres", "Covered dining terrace", "Separate guest apartment", "Garden of umbrella pine and lavender", "Garage for four cars"],
    day: [
      { from: 6, text: "The garden side is still in shade. The sea is already bright." },
      { from: 10, text: "Sun reaches the pool and the lower terrace." },
      { from: 13, text: "The roofs shade the glass. Inside stays cool and even." },
      { from: 17, text: "Light comes in low under the roofs and crosses the living room floor." },
      { from: 20, text: "The last sun is on the pool, and the stone turns the colour of honey." },
    ],
    sun: [12, 21], best: 19,
    location: [
      "Cap Ferrat is a wooded peninsula between Nice and Monaco, with a footpath around most of its shore.",
      "The village harbour, the market and the small beaches are all close by. The nearest international airport is Nice.",
    ],
    map: [43.688, 7.333, 14],
  },
  {
    id: "casa-ondara", name: "Casa Ondara", place: "Mallorca", region: "Balearic Islands", country: "Spain", type: "Villa",
    price: 9_400_000, beds: 5, baths: 5, area: 540, land: "11,000 m² of grove", built: "Board-marked concrete and oak",
    aspect: "South", light: "All day",
    cover: "lumiere-casa-ondara-exterior-olive-court-3x2",
    gallery: ["lumiere-casa-ondara-exterior-olive-court-3x2", "lumiere-casa-ondara-concrete-oak-detail-4x5", "lumiere-casa-ondara-lap-pool-4x5"],
    summary: "Three concrete volumes set among olive trees that were there long before them.",
    description: [
      "Nothing was felled to build Casa Ondara. The three single-storey volumes step around the old trees, and the gaps between them became gravel courts, each with its own hour of shade.",
      "The concrete still carries the grain of the boards it was cast in. Oak screens slide across the southern windows and break the light into lines. From the kitchen, one door leads to the grove and another to a narrow pool made for swimming lengths.",
    ],
    features: ["Lap pool, 20 metres", "Three gravel courts", "Sliding oak screens throughout", "Working olive grove", "Studio with its own entrance"],
    day: [
      { from: 6, text: "First sun reaches the bedroom court through the olive trees." },
      { from: 10, text: "The kitchen and the southern rooms are bright. The screens come across." },
      { from: 13, text: "Lines of light move slowly over the concrete." },
      { from: 17, text: "The lap pool catches the sun between the pines." },
      { from: 20, text: "The olive court holds the warmth of the day." },
    ],
    sun: [8, 19], best: 13,
    location: [
      "The house stands in open country in the quieter part of the island, among dry-stone walls, almond fields and pine woods.",
      "Village shops and the coast are a short drive away. Palma has the nearest international airport.",
    ],
    map: [39.57, 3.0, 9],
  },
  {
    id: "penthouse-aurelio", name: "Penthouse Aurelio", place: "Milan", region: "Lombardy", country: "Italy", type: "Penthouse",
    price: 7_200_000, beds: 4, baths: 4, area: 320, land: "140 m² roof terrace", built: "1930s, restored interior",
    aspect: "West", light: "Evening",
    cover: "lumiere-penthouse-aurelio-salon-evening-3x2",
    gallery: ["lumiere-penthouse-aurelio-salon-evening-3x2", "lumiere-penthouse-aurelio-dining-room-4x5", "lumiere-penthouse-aurelio-roof-terrace-4x5"],
    summary: "The top floor of a rationalist building, panelled in walnut and turned towards the evening.",
    description: [
      "The apartment takes the whole of the top floor. Its walnut panelling and travertine floors follow the lines of the original 1930s plan, with the salon, dining room and library opening one from the next along the western side.",
      "A stair behind the bronze fireplace leads up to a planted terrace. From there the city is mostly roofs, bell towers and, on clear days, the Alps.",
    ],
    features: ["Private lift entrance", "Bronze-framed fireplace", "Library for 3,000 books", "Planted roof terrace", "Two cellar rooms"],
    day: [
      { from: 6, text: "The bedrooms on the courtyard side wake gently, without direct sun." },
      { from: 10, text: "Soft light throughout. A good time to read in the library." },
      { from: 13, text: "Sun reaches the roof terrace." },
      { from: 16, text: "The salon warms. Walnut turns from brown to red." },
      { from: 20, text: "The rooftops go dark one by one below the terrace." },
    ],
    sun: [14, 20], best: 18,
    location: [
      "The building is on a residential street in the centre of Milan, near public gardens and a short walk from the galleries and shops of the old city.",
      "Two metro lines, the central station and Linate airport are all within easy reach.",
    ],
    map: [45.47, 9.19, 13],
  },
  {
    id: "masseria-torrebianca", name: "Masseria Torrebianca", place: "Puglia", region: "Adriatic coast", country: "Italy", type: "Estate",
    price: 11_800_000, beds: 9, baths: 10, area: 1_150, land: "18 hectares of olive grove", built: "Fortified farmhouse, restored",
    aspect: "East", light: "Morning",
    cover: "lumiere-masseria-torrebianca-coast-groves-3x2",
    gallery: ["lumiere-masseria-torrebianca-coast-groves-3x2", "lumiere-masseria-torrebianca-vaulted-hall-4x5", "lumiere-masseria-torrebianca-courtyard-4x5"],
    summary: "A whitewashed farmhouse with a watchtower, facing the sunrise across its own olive groves.",
    description: [
      "Torrebianca was built to keep watch. Its limestone walls are more than a metre thick, and its square tower looks out over the groves to the Adriatic. The restoration kept the openings small and the rooms plain.",
      "Life here gathers in the vaulted hall and the courtyard, where a stone stair climbs to the roof. The nine bedrooms are spread between the main house, the tower and the old stables, so a large family can be together or not.",
    ],
    features: ["Vaulted hall for thirty guests", "Nine bedrooms in three buildings", "Olive press and store", "Private path to the sea", "Walled citrus garden"],
    day: [
      { from: 6, text: "The sun rises out of the sea and comes straight through the eastern gate." },
      { from: 9, text: "The courtyard stair is in full light. Breakfast is outside." },
      { from: 12, text: "Thick walls keep the hall cool through the middle of the day." },
      { from: 16, text: "Shade returns to the courtyard." },
      { from: 20, text: "The tower keeps the last light." },
    ],
    sun: [6, 13], best: 8,
    location: [
      "The estate lies on the flat, bright coast between Bari and Brindisi, where old olive groves run almost to the water.",
      "Whitewashed hill towns and fishing harbours are close by. Both cities have airports.",
    ],
    map: [40.85, 17.4, 11],
  },
  {
    id: "thalassa-house", name: "Thalassa House", place: "Paros", region: "Cyclades", country: "Greece", type: "Villa",
    price: 6_100_000, beds: 4, baths: 4, area: 360, land: "6,500 m² of terraces", built: "Dry stone and plaster",
    aspect: "West", light: "Evening",
    cover: "lumiere-thalassa-house-living-room-sea-window-3x2",
    gallery: ["lumiere-thalassa-house-living-room-sea-window-3x2", "lumiere-thalassa-house-hillside-exterior-4x5", "lumiere-thalassa-house-bedroom-4x5"],
    summary: "A low island house of stone and plaster, with one square window for each view worth keeping.",
    description: [
      "From the path above, Thalassa House is hard to find. Its outer walls are the same dry stone as the terraces around it, and its roofs are planted. Inside, everything is smooth, pale and quiet.",
      "There are few windows and each was placed by hand, on site, before the walls went up. The largest frames the Aegean from a long plaster bench. The bedrooms sit deeper in the hill, under chestnut beams, and stay cool without machinery.",
    ],
    features: ["Planted roofs", "Built-in plaster seating", "Outdoor kitchen under a reed canopy", "Rainwater cistern", "Stone path to a small cove"],
    day: [
      { from: 6, text: "The hill holds back the sunrise. The house sleeps late." },
      { from: 10, text: "Even, reflected light on every wall." },
      { from: 14, text: "Sun arrives on the outdoor kitchen, filtered by the reeds." },
      { from: 17, text: "A square of light enters the living room and starts to climb the wall." },
      { from: 20, text: "The sun sets inside the frame of the large window." },
    ],
    sun: [14, 21], best: 20,
    location: [
      "Paros lies in the middle of the Cyclades. The house is on a terraced hillside away from the main towns, above a stretch of rock and clear water.",
      "Ferries connect the island with Athens and its neighbours, and there is a small airport.",
    ],
    map: [37.08, 25.15, 11],
  },
  {
    id: "maison-verriere", name: "Maison Verrière", place: "Paris", region: "Left Bank", country: "France", type: "Townhouse",
    price: 14_200_000, beds: 5, baths: 5, area: 460, land: "Courtyard garden, 120 m²", built: "Nineteenth century, new glass facade",
    aspect: "East", light: "Morning",
    cover: "lumiere-maison-verriere-garden-facade-3x2",
    gallery: ["lumiere-maison-verriere-garden-facade-3x2", "lumiere-maison-verriere-staircase-detail-4x5", "lumiere-maison-verriere-library-4x5"],
    summary: "A stone townhouse, closed to the street and entirely open to its garden.",
    description: [
      "The street front gives nothing away. Behind it, the whole rear of the house has been opened with three storeys of blackened steel and glass, so that morning light travels from the garden to the foot of the stair.",
      "The old rooms keep their mouldings, their herringbone oak and their proportions. The library is on the first floor, the kitchen opens to the courtyard, and the main bedroom has the top of the glass wall to itself.",
    ],
    features: ["Three-storey glass facade", "Original stone staircase", "Panelled oak library", "Courtyard garden", "Wine cellar"],
    day: [
      { from: 6, text: "Early light reaches the top bedroom through the glass." },
      { from: 8, text: "The whole facade is lit. The stair glows from below." },
      { from: 12, text: "The sun moves over the roof. The garden turns cool and green." },
      { from: 16, text: "Reflected light from the opposite wall fills the library." },
      { from: 20, text: "Lamps on. The house becomes a lantern in its own courtyard." },
    ],
    sun: [6, 12], best: 9,
    location: [
      "The house is on a quiet street on the Left Bank, in a neighbourhood of bookshops, small galleries and schools.",
      "The river and the Luxembourg Gardens are both within walking distance.",
    ],
    map: [48.85, 2.33, 14],
  },
  {
    id: "cobertura-tejo", name: "Cobertura Tejo", place: "Lisbon", region: "Historic centre", country: "Portugal", type: "Penthouse",
    price: 4_300_000, beds: 3, baths: 3, area: 240, land: "95 m² terrace", built: "Limestone, ash and lime wash",
    aspect: "South", light: "All day",
    cover: "lumiere-cobertura-tejo-terrace-river-3x2",
    gallery: ["lumiere-cobertura-tejo-terrace-river-3x2", "lumiere-cobertura-tejo-kitchen-4x5", "lumiere-cobertura-tejo-bathroom-4x5"],
    summary: "A bright, plain apartment above the rooftops, with the river along its whole southern side.",
    description: [
      "Lisbon’s light comes from two directions, the sky and the river. This apartment was arranged to use both. Every main room opens to a single long terrace, and the lime-washed walls carry the brightness to the back.",
      "Materials are few: one limestone for the floors, the kitchen island and the baths, and one pale ash for everything that opens and closes.",
    ],
    features: ["Terrace along the full width", "Kitchen island cut from one block", "Freestanding stone bath", "Lift to the apartment", "Two parking spaces"],
    day: [
      { from: 6, text: "Low sun along the terrace. The river is silver." },
      { from: 9, text: "The kitchen and living room are in full light." },
      { from: 13, text: "Pale floors send the sun up to the ceiling." },
      { from: 17, text: "The roofs below turn from orange to red." },
      { from: 20, text: "The river keeps the light longest." },
    ],
    sun: [7, 20], best: 12,
    location: [
      "The building is on one of the hills of the old city, among tiled facades, steep lanes and viewpoints.",
      "Trams, the riverside and the main station are close. The airport is a short ride away.",
    ],
    map: [38.713, -9.135, 14],
  },
  {
    id: "quinta-da-nevoa", name: "Quinta da Névoa", place: "Comporta", region: "Alentejo coast", country: "Portugal", type: "Estate",
    price: 8_700_000, beds: 6, baths: 6, area: 690, land: "9 hectares of pine and dune", built: "Cedar and thatch",
    aspect: "South-east", light: "Morning",
    cover: "lumiere-quinta-da-nevoa-pavilions-mist-3x2",
    gallery: ["lumiere-quinta-da-nevoa-pavilions-mist-3x2", "lumiere-quinta-da-nevoa-pavilion-living-4x5", "lumiere-quinta-da-nevoa-boardwalk-4x5"],
    summary: "Four timber pavilions between the pines and the rice fields, joined by a walk above the sand.",
    description: [
      "Névoa means mist, and most mornings there is some. It lies over the rice fields until the sun is above the pines, then clears within minutes. The four pavilions stand on short posts, so the ground and its plants carry on beneath them.",
      "One pavilion is for living, one for cooking and eating, and two for sleeping. Between them runs a raised cedar walk that ends in the dunes. Everything outside has been left to turn silver.",
    ],
    features: ["Four separate pavilions", "Raised cedar boardwalk", "Natural swimming pond", "Stables and paddock", "Path through the dunes"],
    day: [
      { from: 6, text: "Mist over the rice fields. The boardwalk disappears into it." },
      { from: 9, text: "Sun through the pines, and the doors fold back." },
      { from: 13, text: "Deep thatch shades the pavilions." },
      { from: 17, text: "The dunes are gold. The pavilions are already cool." },
      { from: 20, text: "The pond is the last bright thing on the land." },
    ],
    sun: [7, 14], best: 8,
    location: [
      "Comporta is a stretch of rice fields, pine woods and long beaches south of Lisbon, protected and thinly built.",
      "The village has a few shops and restaurants. Lisbon and its airport are reached by road.",
    ],
    map: [38.38, -8.78, 12],
  },
];

export const byId = (id?: string) => properties.find((p) => p.id === id);
export const euro = (n: number) => `€${n.toLocaleString("en-GB")}`;
export const area = (n: number) => `${n.toLocaleString("en-GB")} m²`;

/** Three other homes, starting with those that share the most with this one. */
export const related = (p: Property) =>
  properties
    .filter((o) => o.id !== p.id)
    .map((o) => ({ o, score: Number(o.light === p.light) * 2 + Number(o.type === p.type) + Number(o.country === p.country) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ o }) => o);
