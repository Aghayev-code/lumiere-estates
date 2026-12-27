# Lumière Estates: creative direction

Craftlane Studio portfolio project. Fictional brand. Status: awaiting approval of direction and images.

## The idea: every house is described by its light

*Lumière* means light. Most agencies lead with floor area. This one leads with aspect: which way a house faces, and when the sun reaches it. Each property carries a small sun mark beside its price and size, and its photographs are taken at its best hour.

It gives the agency a point of view, gives the listing a detail nobody else has, and keeps the site restrained because the photographs carry the light and the interface stays quiet.

**Directions set aside.** A dark cinematic site looks costly at first but is tiring for reading details, and the brief asks for ivory. A listing-first portal is quicker to scan but reads as a marketplace, not a publication.

## Page architecture

**Home.** Full-screen hero with the headline in the open sky and the property search along the calm lower edge. Then featured properties in three different sizes, an editorial introduction, exclusive locations as a typographic list over the coastline photograph, philosophy, contact and footer. The search opens Properties with its filters already applied.

**Properties.** Eight sample properties in a two-column grid with uneven heights. Filters for location, type and price combine, show a live count, can be cleared, and are kept in the address so a result can be shared. An empty result suggests which filter to loosen.

**Property details.** One page for each property: large gallery with full-screen view, keyboard and swipe; description; specifications; aspect and light; location; inquiry form with the property already filled in; three related properties.

**About.** Story, philosophy, services and team. Team is shown as roles with sample names and no portraits, so no generated face is presented as an employee.

**Contact.** Form, contact details and office, all marked as sample content.

**Also built.** A designed 404 page, and per-page titles, descriptions, social cards and structured data.

## The sample properties

| Property | Location | Type | Price | Beds | Area | Faces | Best light |
|---|---|---|---|---|---|---|---|
| Villa Solenne | Cap Ferrat, France | Villa | €18,500,000 | 6 | 780 m² | South-west | Evening |
| Casa Ondara | Mallorca, Spain | Villa | €9,400,000 | 5 | 540 m² | South | All day |
| Penthouse Aurelio | Milan, Italy | Penthouse | €7,200,000 | 4 | 320 m² | West | Evening |
| Masseria Torrebianca | Puglia, Italy | Estate | €11,800,000 | 9 | 1,150 m² | East | Morning |
| Thalassa House | Paros, Greece | Villa | €6,100,000 | 4 | 360 m² | West | Evening |
| Maison Verrière | Paris, France | Townhouse | €14,200,000 | 5 | 460 m² | East | Morning |
| Cobertura Tejo | Lisbon, Portugal | Penthouse | €4,300,000 | 3 | 240 m² | South | All day |
| Quinta da Névoa | Comporta, Portugal | Estate | €8,700,000 | 6 | 690 m² | South-east | Morning |

Every price, name and property is fictional and labelled as such on the site. There are no awards, sales figures, memberships or testimonials.

## Design system

**Type.** Gilda Display for headlines: one weight, upright, close to letters cut in stone. Instrument Sans for navigation, specifications and body. Emphasis comes from size and space, never from bold headlines.

| Role | Desktop | Phone |
|---|---|---|
| Headline 1 | 92 / 1.02 | 46 / 1.06 |
| Headline 2 | 56 / 1.1 | 34 / 1.14 |
| Property name | 34 / 1.15 | 27 / 1.2 |
| Lead paragraph | 24 / 1.5 | 20 / 1.5 |
| Body | 17 / 1.65 | 17 / 1.65 |
| Specification | 15 / 1.5 | 15 / 1.5 |

**Colour.** Ivory #F6F3EA, stone #DDD7C9, charcoal #24272A, slate #5C5F60, bronze #86663E. Charcoal on ivory is 13.5:1, slate 5.8:1 and bronze 4.8:1, so all three can carry text on ivory. On stone, bronze drops to 3.7:1 and is used for rules and marks only. A lighter bronze, #B99A6E, is reserved for charcoal grounds (5.7:1).

**Grid.** Twelve columns with a 32px gutter, and margins of 72, 40 and 20px. Section spacing runs from 112 to 220px. Hairlines in stone separate information. Corners are square. No boxes around properties and no shadows.

**Controls.** Filters are plain text menus on a hairline. One charcoal button style. Targets are at least 44px, with a visible 2px bronze focus outline.

## Motion

- Choosing a property expands its photograph into the detail page's gallery, where the browser supports it.
- Photographs settle from 104% to 100% over 1,100ms, once.
- Filtered results cross-fade in place over 250ms.
- Headlines appear without animation, so the first screen reads immediately.
- With reduced motion switched on, everything appears at once.

## Development plan

1. Vite, React, TypeScript and React Router, with every route and all eight property pages pre-rendered to real HTML.
2. Plain CSS with design tokens. Self-hosted fonts. No component library.
3. Property data in one typed file that feeds the search, filters, detail pages and related properties.
4. Images converted to AVIF and WebP at several widths, with fixed dimensions.
5. Build shared parts, then Properties and details, Home, About and Contact.
6. Screenshots at 1440, 768 and 390px, then fixes.
7. Automated checks of links, filter combinations, gallery, mobile navigation, forms, keyboard use and accessibility.

## Decisions I made that you can change

- **Forms:** they validate fully, then say clearly that this is a demonstration and nothing was sent.
- **Three images for each property:** enough for a real gallery without asking for sixty pictures.
- **Location information:** the area described in words with a map link to the region, never a false address.
- **Prices:** in euros, marked as samples.
