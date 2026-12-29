# Redesign: audit and direction

Written before any change was made. Figures come from a local build measured at 320 to 1920 px.

## What exists and stays

React 19, React Router (pre-rendered, no server), Vite, plain CSS with tokens, 28 photographs in AVIF and WebP, two typefaces (Gilda Display, Instrument Sans). Eight homes, filters kept in the address, a gallery with a full-screen view, a sun dial for each home, a validated inquiry form, 35 browser tests. Lighthouse on the homepage: 99 on a phone, 100 on a desktop. The palette, the typefaces, the homes, the copy, every section and every route stay.

## Findings

| Where | Finding |
| --- | --- |
| Hero search | A row of three selects and a button, as on any listing site. On a phone it is 300 px of form. The Properties page already has a better idea: the filter is a sentence. |
| Hero search | Nothing says how many homes match until the next page. |
| All pages, phone and tablet | Footer and text links are 36 px high, and the filters on Properties are 40. The minimum comfortable target is 44. |
| Featured homes, phone | Four cards of the same shape in one column. The page loses its rhythm exactly where the desktop has the most. |
| Cards | Price, bedrooms and area are three loose lines. They should compare at a glance from card to card. |
| Where we work | A list of countries. For an agency defined by where the sun is, there is no geography. |
| A home, phone | Bedrooms, area and bathrooms are 1,000 px below the title. The inquiry form is 2,900 px below it, with no way to jump there. |
| A home | The location is described and never shown. |
| About | The title promises a sundial. There is none. |
| Inquiry and footer | Both are charcoal, so the end of every page is one dark slab. |
| Mobile menu | A plain dark panel with a fade. |
| Stylesheet | 26 colours written outside the token block. |

## Direction

*Homes are described by their light.* The redesign gives that idea an instrument in each place where the visitor has to decide something.

1. **Search is a sentence,** on the homepage as well as on Properties, and it counts the homes while you choose.
2. **A drawn map** (coastlines from Natural Earth, public domain) places all eight homes. It answers the list beside it, and each home shows its own position on it.
3. **A sundial** on the About page, in one line weight, whose shadow is where the sun is in Paris now.

Line drawing belongs to this agency (maps, sections, dials) and photography does the rest. The only entrance is the hero, which goes from before sunrise to its own light. On a phone, a home keeps its price and the way to ask about it within reach of the thumb. Scroll motion uses GSAP, loaded after the page is usable, and none of it runs when the visitor prefers reduced motion.

## Result

Checked at 320, 360, 375, 390, 414, 430, 480, 768, 820, 1024, 1280, 1440 and 1920 px on five pages: no sideways scrolling, clipped headings, missing pictures, targets under 44 px or console errors. 48 browser tests pass. Lighthouse on the homepage, measured locally: performance 97 to 99 on a phone and 100 on a desktop, 100 in every other category.
