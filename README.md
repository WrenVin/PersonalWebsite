# Vincent Wren

Astro portfolio for [vincentwren.com](https://vincentwren.com).

Run `npm ci`, then `npm run dev`. Use `npm run build` to generate the static site in `dist/` and `npm run preview` to inspect the output. The GitHub Pages workflow on the original repository publishes pushes to main. Keep the custom domain in `public/CNAME`.

## Editing

- Use `src/data/site.ts` for contact information, the opening paragraph, experience, skills, publications, and education. The personal essay is in `src/pages/index.astro`.
- Each entry in `src/data/projects.ts` creates a page and an index entry. Keep existing slugs to preserve links. Blank lines separate paragraphs. The first image appears alongside the lead. Additional images follow the text.
- Choose the three featured projects, captions, and cover images in `src/data/portfolio.ts`. Titles come from `src/data/projects.ts`. The archive includes every entry and sorts by year.
- For a public ArcGIS item, set `webmapId` on a project with no images. The two projects with a `studyFigure` use local graphics and direct ArcGIS links because the embedded items prompted for sign-in during testing. Remove that field if public access is enabled and verified.
- The Hovenring photograph is in `public/images/hovenring.webp`. The caption links to the original published essay. Bike share and grocery map images are from the research PDFs. The self-hosted font licenses are in `public/fonts/`.

## Houston maps

The homepage uses the base layer as a project index. Edit the location, title, and link in `src/components/ProjectMap.astro`. The longitude and latitude set the dot. The label positions are percentages of the map width and height.

The map in `src/components/Comparison.astro` uses three registered WebP layers. The native range input clips the two transparent network overlays over the same base. Source data comes from [Houston Crash Data Dashboard](https://github.com/WrenVin/PharisFellowshipVisionZero/tree/e6371a42ca8b661ecce18f2708aa4aad575113db), with street data © OpenStreetMap contributors and City of Houston data.

- The background uses `docs/segments.packed.json`, `docs/freeway_sections.packed.json`, and `docs/parks.geojson`.
- Blue is the city’s 2022 High Injury Network from `docs/hin.geojson`.
- Red is the final 605-mile Concept Proactive Safety Network from `data/processed/houston_concept_psn.geojson`. The temporal validation used a separate model fitted through 2021.

All three source images are 1920 × 1400 at 7.8 m per pixel, centered on 29.7567, -95.37, with north up. Keep registration identical across layers.
