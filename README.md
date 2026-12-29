# Lumière Estates

A fictional luxury property agency. Portfolio project by Craftlane Studio.
React, TypeScript, React Router and Vite, pre-rendered to static HTML.

    npm install
    npm run images      # process the photographs
    npm run dev         # work on the site
    npm run build       # finished site in build/client
    npm run preview     # view the finished site at localhost:4176
    npm test            # build first; needs Playwright's Chromium

**Photographs.** Put originals in `assets/source/` under the filenames in `docs/imagegen-brief.md`,
then run `npm run images` and build again. Until one arrives, its place shows a plain sky with the sun at that home's best hour.

**Homes.** All text, prices and hours of sun are in `app/data/properties.ts`. Everything is a sample.
After adding a home or changing its place, run `npm run map`: it redraws `app/data/map.json` and `public/map.svg` from Natural Earth.

**Motion.** `app/lib/motion.ts` loads GSAP after the page is usable, and only for visitors who have not asked for reduced motion.
The audit and the reasons behind the design are in `docs/redesign.md`.

**Publishing.** `npm run build:pages` builds for GitHub Pages at `/lumiere-estates/`; the contents of `build/client` go on the `gh-pages` branch.
For another address set `VITE_SITE_URL`. The forms validate but do not send, and say so.
