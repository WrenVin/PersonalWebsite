export type Project = {
  slug: string;
  title: string;
  tool: string;
  date: string;
  /** Short, neutral one-liner used on cards. */
  summary: string;
  /** Longer description shown on the project page. */
  description: string;
  /** Bullet points describing the work. */
  highlights: string[];
  /** A headline figure to feature, if the project has one. */
  stat?: { value: string; label: string };
  /** Public ArcGIS web map item id, rendered with the ArcGIS Maps SDK 4.x. Preferred. */
  webmapId?: string;
  /** For restricted ArcGIS items, show a local graphic and a direct link. */
  studyFigure?: 'land' | 'racks';
  /** Full iframe URL for StoryMaps / Experience Builder / web scenes. */
  mapEmbed?: string;
  /**
   * Link-out fallback for maps too data-heavy to embed live (e.g. layers with
   * very high-vertex geometry). Renders a panel with an "open on ArcGIS" button
   * instead of an inline map. Use until the map is optimized (simplified
   * geometry or published as tiles), then switch back to `webmapId`.
   */
  mapLink?: string;
  /** External link (devpost, github, live site). */
  link?: { href: string; label: string };
  /** Additional external links when one is not enough (dashboard, paper, repo). */
  links?: { href: string; label: string }[];
  /** Award / recognition, shown as a badge (e.g. a hackathon win). */
  award?: string;
  /** Project images, shown as a gallery on the project page. */
  images?: { src: string; alt: string }[];
  /** Tags for filtering / display. */
  tags: string[];
  /** Whether this is a primary spatial project (vs. older secondary work). */
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: 'vision-zero-houston',
    title: 'Houston Crash Data Dashboard',
    tool: 'Python',
    date: 'May 2026 – Aug 2026',
    summary:
      'Houston’s High Injury Network marks streets where crashes have killed or seriously injured the most people. I used street design to look for other places where people face similar risks.',
    description: `How much can a street’s design tell me about the risk of a serious crash?

I built a model of severe crash frequency using street characteristics and computer vision features from 59,261 street images. I fitted the model with crashes through 2021, then tested it on crashes from 2023 to mid-2026. I also held out entire council districts to see whether it worked in unfamiliar neighborhoods.

At the same street mileage, the design model captured 51% of severe crashes in the test period. The city’s network captured 46%. The most useful finding was where the two disagreed. During the test period, 574 severe crashes occurred on high-risk streets that the city’s network missed.

The interactive comparison shows the adopted 2022 network and the separate Concept Proactive Safety Network I drew after validation. That final network uses the full dataset and groups high-risk segments into corridors. It shares 304 miles with the city’s network and adds 301 miles.

I also built and continue to maintain a public dashboard with 421,679 crash records across 66,922 Houston street segments. People can search by street, district, neighborhood, travel mode, or time of day and print a report for a council office.

I did this work through the Pharis Fellowship at the University of Houston Honors College and HPE Data Science Institute, in partnership with the office of Council Member Joseph Panzarella. My sole-authored paper was accepted for presentation at the 2027 Transportation Research Board Annual Meeting.`,
    highlights: [
      'Built and maintain a public citywide dashboard making 421,679 crash records across 66,922 street segments explorable by street, district, neighborhood, mode, and time.',
      'Modeled crash risk from street design: negative binomial regression plus computer-vision features (SegFormer, Faster R-CNN) from 59,261 street images.',
      'Validated spatially and temporally: the design model captured 51% of held-out severe crashes vs 46% for the City’s High Injury Network.',
      'Identified roughly 300 miles of high-risk streets missing from the official network, where 574 severe crashes later occurred.',
      'Sole author of a paper accepted for presentation at the TRB 2027 Annual Meeting.',
    ],
    stat: {
      value: '51%',
      label: 'of severe crashes in the test period, compared with 46% for the city’s network at the same mileage',
    },
    images: [
      {
        src: '/images/projects/vision-zero-hin-vs-psn.jpg',
        alt: 'Two maps of Houston side by side: the City’s crash-based High Injury Network and this project’s design-based Proactive Safety Network, with held-out capture rates of 46% and 51%.',
      },
    ],
    links: [
      { href: 'https://wrenvin.github.io/PharisFellowshipVisionZero/vision-zero.html', label: 'Open the live dashboard' },
      { href: '/research/vision-zero-trb-paper.pdf', label: 'Read the paper (PDF)' },
      { href: 'https://github.com/WrenVin/PharisFellowshipVisionZero', label: 'View the code on GitHub' },
    ],
    tags: ['Python', 'Computer Vision', 'Statistics', 'Transportation Safety', 'Research'],
    featured: true,
  },
  {
    slug: 'bikeshare-equity-siting',
    title: 'Equitable Bike Share Station Siting',
    tool: 'ArcGIS Pro',
    date: 'Spring 2026',
    summary:
      'Modeling where a future Houston bike share should place stations to balance ridership and equity.',
    description: `When Houston BCycle closed in 2024, I wondered how much more of the city a replacement could serve with the same number of stations.

I started with the 123 stations operating in 2021. I used the pedestrian network and 2020 Census population to place 123 stations where the most residents could reach one in five minutes on foot. That change alone raised the modeled population within reach from 74,304 to 197,385.

Maximizing total coverage leaves another question. Who gets a station? I ran a second allocation using neighborhood poverty, demographics, and vehicle availability from the American Community Survey. It shifted stations toward the East End, Third Ward, and Southeast Houston.

I conducted this study with support from the University of Houston Provost Undergraduate Research Scholarship and guidance from Donna Kacmar in the Hines College of Architecture.`,
    highlights: [
      'Modeled optimal station placement with ArcGIS Network Analyst location-allocation against 2020 Census population.',
      'A same-size theoretical network reached 197,385 residents within a 5-minute walk, 2.65x the 2021 BCycle system.',
      'Built a custom, population-normalized equity score from poverty, demographics, and vehicle access.',
      'Re-ran the allocation on the equity score to redistribute stations into underserved neighborhoods.',
    ],
    stat: { value: '2.65×', label: 'as many residents within a five-minute walk as the 2021 BCycle network' },
    images: [
  {src:'/images/projects/bike-share-houston.png',alt:'Red dots mark 2021 BCycle stations. Blue stars mark the same number of stations placed to reach as many residents as possible within a five-minute walk.'},
  {src:'/images/projects/bike-share-heights.png',alt:'In the Houston Heights, lines connect residential locations to proposed stations. The original study poster explains the allocation model.'}
],
    link: { href: '/research/bikeshare-equity-poster.pdf', label: 'View the research poster (PDF)' },
    tags: ['ArcGIS Pro', 'Network Analysis', 'Equity', 'Transportation', 'Research'],
    featured: true,
  },
  {
    slug: 'midtown-complete-streets',
    title: 'Midtown Houston Complete Streets Visualization',
    tool: 'ArcGIS CityEngine',
    date: 'Fall 2025',
    summary:
      'Could Louisiana and Smith fit wider sidewalks, protected bike lanes, and dedicated bus lanes without widening the streets?',
    description: `I modeled a block between Louisiana and Smith in Midtown Houston. In the original section, five lanes of traffic each took up twelve feet. The sidewalks measured just four and a half feet.

In CityEngine, I doubled the width of the sidewalks, added a six-foot protected bike lane and a ten-foot bus lane, and kept two ten-foot lanes for other traffic. All of this fits between the existing property lines.

The drawings show what can physically fit in the right-of-way. Evaluating the effect on traffic and bus service would require a separate study.`,
    highlights: [
      'Procedurally modeled a 3D before-and-after retrofit of the Louisiana & Smith corridor in CityEngine.',
      'Reallocated five 12ft car lanes into 9ft sidewalks, a 6ft protected bike lane, a 10ft bus lane, and two 10ft general lanes.',
      'Showed road-diet feasibility within the existing right-of-way, with no widening required.',
    ],
    stat: { value: '5 to 2', label: 'general-purpose car lanes, the rest reallocated to transit, bikes, and people' },
    images: [
      { src: '/images/projects/midtown-1-section.jpg', alt: 'Before-and-after street cross-section: five 12ft car lanes become 9ft sidewalks, a 6ft protected bike lane, a 10ft bus lane, and two 10ft general lanes.' },
      { src: '/images/projects/midtown-2-today.jpg', alt: 'Aerial of the Louisiana & Smith corridor today, showing wide multi-lane arterials.' },
      { src: '/images/projects/midtown-3-transformed.jpg', alt: 'Aerial of the transformed corridor with protected bike lanes, bus lanes, and street trees.' },
    ],
    tags: ['CityEngine', '3D', 'Complete Streets', 'Houston'],
    featured: true,
  },
  {
    slug: 'transit-equity-frequency',
    title: 'Houston Transit Equity & Frequency Study',
    tool: 'ArcGIS Pro',
    date: 'Fall 2025',
    summary:
      'Who lives within a quarter-mile walk of a frequent METRO route?',
    description: `How often a bus comes matters as much as whether there’s a stop nearby. I used METRO’s published schedule data to identify routes with frequent service.

I drew a quarter-mile walk area around the frequent network and compared it with Census block group populations. The resulting map shows where a short walk puts residents within reach of frequent service, and where a gap in that network leaves a neighborhood out.`,
    highlights: [
      'Mapped METRO’s frequent network from GTFS with 0.25-mile walksheds over Census Block Group population to find access gaps.',
      'Visualized coverage gaps to surface disparities in access to frequent transit.',
    ],
    images: [
      { src: '/images/projects/transit-walkable-access.jpg', alt: 'Map of Houston shaded by the percentage of each Census block group within a quarter-mile walk of a high-frequency METRO route.' },
    ],
    tags: ['ArcGIS Pro', 'GTFS', 'Transit', 'Equity'],
    featured: true,
  },
  {
    slug: 'downtown-land-use',
    title: 'Downtown Houston Land Use Analysis',
    tool: 'ArcGIS Pro',
    date: 'Fall 2025',
    summary:
      'Quantifying how much of downtown’s land is given to vehicles versus people.',
    description: `How much space would you see devoted to cars if you looked down on downtown Houston?

I combined City of Houston, H-GAC, and OpenStreetMap data in ArcGIS Pro and measured the footprints of roads, parking, sidewalks, and parks. Roads and parking occupied an estimated 71.9% of the study area. Sidewalks and parks occupied 9.2%.

That calculation only describes the ground plane. I also built a 3D scene to show how much parking rises above it in garages.`,
    highlights: [
      'Combined City of Houston, H-GAC, and OpenStreetMap data in ArcGIS Pro.',
      'Built a 3D scene of parking plus a four-part land-use analysis (roads, parking, sidewalks, parks).',
      'Found that 71.9% of downtown land serves vehicles vs. 9.2% for pedestrians.',
    ],
    stat: { value: '71.9%', label: 'of downtown land in the study area was devoted to roads and parking' },
    studyFigure: 'land',
    webmapId: '5929c6f281d04567b0585d9c5c820ce1',
    tags: ['ArcGIS Pro', 'Land Use', 'OSM', 'Houston'],
    featured: true,
  },
  {
    slug: 'campus-bike-parking',
    title: 'Campus Bike Parking Utilization Field Survey',
    tool: 'ArcGIS Online',
    date: 'Fall 2025',
    summary:
      'Are there too few bike racks on campus, or are they in the wrong places?',
    description: `When I counted bikes and scooters at the University of Houston, the racks at the library were over capacity. At the residence halls, many racks sat nearly empty.

I visited 74 rack locations around noon on a weekday, recording the number of spaces and the number in use in ArcGIS Field Maps. I mapped those two counts together in ArcGIS Pro to show where demand outstripped supply.

The survey suggested a place to start. Could the university move some racks from the dorms to the library? I used this pilot to design a larger campus study for fall 2026.`,
    highlights: [
      'Surveyed 74 bike-rack locations with ArcGIS Field Maps at weekday peak (around noon).',
      'Recorded total capacity and real-time usage, counting both bicycles and scooters.',
      'Built a bivariate symbology in ArcGIS Pro to expose capacity-versus-demand imbalances.',
    ],
    stat: { value: '74', label: 'bike-rack locations surveyed' },
    studyFigure: 'racks',
    webmapId: 'c93db6af604041dbba33df9f28541e06',
    tags: ['ArcGIS Online', 'Field Maps', 'Survey', 'Campus'],
    featured: true,
  },
  {
    slug: 'amenity-equity',
    title: 'Equitable Access to Everyday Services',
    tool: 'QGIS',
    date: 'Summer 2025',
    summary:
      'Which neighborhoods have nearby grocery stores, playgrounds, and other everyday services?',
    description: `Of the 150 grocery stores I mapped in Harris County, two were in majority-Black census block groups. About 7.9% of the county’s population lived in those block groups.

I joined locations for five types of amenities to Census demographics in QGIS. Grocery stores showed the widest gap. Counting what falls inside a neighborhood gives one measure of access. It leaves open how far people travel to shop across a neighborhood boundary.`,
    highlights: [
      'Performed spatial joins in QGIS to correlate amenity density with Census demographics.',
      'Found majority-Black neighborhoods house 7.9% of people but only 1.3% of grocery stores.',
    ],
    stat: { value: '1.3%', label: 'of grocery stores in majority-Black neighborhoods (7.9% of pop.)' },
    images: [{src:'/images/projects/places.jpeg', alt:'Grocery stores mapped against the share of Black residents in Harris County census block groups. The two highlighted stores are a Kroger and a Fiesta Mart.'}],
    link: { href: '/research/houston-equity-of-places.pdf', label: 'View the analysis (PDF)' },
    tags: ['QGIS', 'Equity', 'Census', 'Houston'],
    featured: true,
  },
  {
    slug: 'istanbul-seismic-vulnerability',
    title: 'Istanbul Seismic Vulnerability Index',
    tool: 'ArcGIS Pro',
    date: 'Fall 2025',
    summary:
      'Where would the strongest ground shaking coincide with a large population?',
    description: `I combined the ground shaking projected for a full rupture of the North Anatolian Fault with the 2022 population of each Istanbul district.

I multiplied the hazard score by the population exposure score and mapped the resulting index in ArcGIS Pro. The highest red shapes show districts where the two overlap most strongly. The index compares districts under one scenario. It cannot predict the damage to individual buildings.`,
    highlights: [
      'Combined hazard (projected ground shaking) and exposure (2022 district population) into one vulnerability index.',
      'Modeled the official worst-case North Anatolian Fault rupture scenario using Spectral Acceleration.',
      'Used 3D extrusion and a graduated color ramp to flag the highest-priority districts for preparedness.',
    ],
    images: [
      { src: '/images/projects/istanbul-vulnerability.jpg', alt: '3D extruded map of Istanbul districts colored and raised by a seismic vulnerability index combining earthquake hazard and population exposure.' },
    ],
    link: {
      href: 'https://www.arcgis.com/apps/mapviewer/index.html?layers=1d66d380bfbb4895b41ef16cae2f6f4d',
      label: 'Open the interactive map',
    },
    tags: ['ArcGIS Pro', '3D Visualization', 'Seismic Risk', 'Istanbul'],
    featured: true,
  },
  {
    slug: 'mars-rover-mapping',
    title: 'Perseverance Rover Path, Jezero Crater',
    tool: 'ArcGIS Pro',
    date: 'Fall 2025',
    summary:
      'A cartographic map tracing NASA’s Perseverance rover path across Jezero Crater on Mars.',
    description: `I traced the route of NASA’s Perseverance rover across an ancient river delta in Jezero Crater. The map pairs a cyan line with satellite imagery so you can follow changes in direction across the terrain.

I designed it for print in ArcGIS Pro, using imagery and basemaps from USGS, NASA/JPL, ESA, HRSC, and Esri.`,
    highlights: [
      'Traced the Perseverance rover’s route across Jezero Crater over Mars satellite imagery.',
      'Produced a print-quality cartographic layout with scale, inset, and source attribution.',
    ],
    images: [
      { src: '/images/projects/mars-rover-path.jpg', alt: 'Cartographic map of NASA’s Perseverance rover path traced in cyan across the Jezero Crater delta on Mars, with scale bar, north arrow, and inset.' },
    ],
    tags: ['ArcGIS Pro', 'Cartography', 'Mars', 'Planetary'],
    featured: true,
  },
  {
    slug: 'netherlands-photo-heatmap',
    title: 'Photographic Footprint of the Netherlands',
    tool: 'Kepler.gl',
    date: 'Spring 2025',
    summary:
      'A heatmap of 13,000 geotagged photos from my semester abroad, layered with GPX tracks from two long-distance bike tours.',
    description: `When I finished my exchange semester in Amsterdam, I had 13,000 geotagged photos. I wanted to see what those pictures could tell me without looking at a single one.

I extracted the coordinates on my Mac and mapped their density in Kepler.gl. Amsterdam, Rotterdam, and Utrecht stood out immediately. So did the strings of photographs between cities.

I laid the GPS tracks from my Tour de Nederland and Tour de Flanders rides over the map. The tracks show where I rode. The photographs show where I stopped to look.`,
    highlights: [
      'Extracted GPS metadata from 13,000 personal photos using a macOS command-line tool.',
      'Built a density heatmap in Kepler.gl, surfacing hotspots in Amsterdam, Rotterdam, and Utrecht.',
      'Overlaid GPX tracks from two bike tours (Tour De Nederland and Tour De Flanders).',
    ],
    stat: { value: '13,000', label: 'geotagged photos mapped' },
    images: [
      { src: '/images/projects/netherlands-photo-heatmap.jpg', alt: 'Heatmap of the Netherlands showing density of 13,000 geotagged photos in yellow, with two bike-tour routes overlaid as lines.' },
    ],
    tags: ['Kepler.gl', 'Heatmap', 'Personal Data', 'Netherlands'],
    featured: true,
  },
  {
    slug: 'diemen-zuid-walkability',
    title: 'A 15-Minute Neighborhood: Diemen-Zuid',
    tool: 'ArcGIS Pro',
    date: 'Fall 2025',
    summary:
      'A walkability analysis of my old Amsterdam neighborhood, mapping what is reachable on foot in 5, 10, and 15 minutes.',
    description: `I started at the apartment where I lived during my semester in Amsterdam. How far could I actually get in five, ten, or fifteen minutes on foot?

I built a pedestrian network from OpenStreetMap in ArcGIS Pro, then calculated walking times along the streets and paths. I added grocery stores, cafés, and pharmacies to see which everyday errands fit inside each band.

I think about those walks when I map access to services in Houston.`,
    highlights: [
      'Generated 5, 10, and 15-minute walking isochrones from a single origin with ArcGIS Network Analyst.',
      'Built the pedestrian network from OpenStreetMap data.',
      'Overlaid OSM amenities (groceries, cafes, pharmacies) to assess everyday walkable access.',
    ],
    images: [
      { src: '/images/projects/diemen-zuid-walkability.jpg', alt: 'Walkability map of Diemen-Zuid, Amsterdam showing 5, 10, and 15-minute walking isochrones around an apartment with grocery, cafe, and pharmacy locations.' },
    ],
    tags: ['ArcGIS Pro', 'Network Analysis', 'Walkability', 'OSM', 'Amsterdam'],
    featured: true,
  },
  {
    slug: 'commute-civic-engagement',
    title: 'The Road to Campus',
    tool: 'Python',
    date: 'Spring 2026',
    summary:
      'Do students with longer trips to campus take part in civic life less often?',
    description: `Kaylee Gallardo and I surveyed 41 University of Houston undergraduates for a Data & Society project. We asked how students travel to campus and how they participate in civic life.

I drew the first portrait in Python. Each fork groups students by where they live and how they get to class. A wider road means more students take it. A longer one means more time on the way to campus.

In the second portrait, each student is a star. We compared commute time with an index of civic engagement. In this small sample there was little evidence of a linear relationship between the two (r = 0.08, p = 0.74).`,
    highlights: [
      'Designed and distributed an original undergraduate survey; cleaned and analyzed 41 responses in Python.',
      'Built “The Road to Campus,” a branching road-map portrait encoding commute time and ridership by transport mode.',
      'Built “Constellations of Civic Life,” mapping each student by commute time and civic-engagement index (PCA).',
      'Found no significant link between commute time and civic engagement (r = 0.08, p = 0.74).',
    ],
    stat: { value: '41', label: 'UH undergraduates surveyed with an original instrument' },
    images: [
      { src: '/images/projects/road-to-campus-portrait.jpg', alt: 'The Road to Campus: a branching road-map data portrait of UH students by residence and transport mode, with road length showing average commute time.' },
      { src: '/images/projects/constellations-civic-life.jpg', alt: 'Constellations of Civic Life: a star map plotting 41 UH students by commute time and civic-engagement score, colored by major and sized by year.' },
    ],
    link: { href: 'https://github.com/kay9116/HON-3350-Final-Project', label: 'View the project on GitHub' },
    tags: ['Python', 'Data Visualization', 'Survey', 'Civic Data'],
    featured: true,
  },
  {
    slug: 'no-higher-no-wider-i10',
    title: 'No Higher No Wider I-10',
    tool: 'Website Manager',
    date: 'Feb 2024 – Present',
    summary:
      'Maintaining an advocacy website for a community effort around the I-10 freeway.',
    description:
      'I build and maintain the advocacy website for No Higher No Wider I-10, a community effort ' +
      'focused on the future of the I-10 freeway corridor and its impact on surrounding neighborhoods.',
    highlights: [
      'Maintain the advocacy website opposing I-10 freeway expansion.',
    ],
    link: { href: 'https://nohighernowideri10.com', label: 'Visit nohighernowideri10.com' },
    tags: ['Web', 'Advocacy', 'Houston'],
    featured: false,
  },
  {
    slug: 'miles-to-victory',
    title: 'Miles to Victory',
    tool: 'Rice Datathon',
    date: '2024',
    summary:
      'A data-science project on how travel affects MLB team performance.',
    description:
      'Built at the Rice Datathon, Miles to Victory examines the relationship between travel ' +
      'distance and Major League Baseball team performance.',
    highlights: ['Analyzed travel’s impact on MLB performance for the Rice Datathon.'],
    link: {
      href: 'https://devpost.com/software/miles-to-victory-travel-s-impact-on-mlb-performance',
      label: 'View on Devpost',
    },
    tags: ['Data Science', 'Hackathon'],
    featured: false,
  },
  {
    slug: 'food-oasis',
    title: 'Food Oasis',
    tool: 'Katy Youth Hacks',
    date: '2023',
    summary:
      'A first-place hackathon web app helping people in food deserts find access to food.',
    description:
      'Food Oasis was built at the Katy Youth Hacks hackathon to help people who live in food ' +
      'deserts find access to food. It won first place and was my first foray into web development.',
    highlights: [
      'Won 1st place at the Katy Youth Hacks hackathon.',
      'Built a web app to improve food access for people in food deserts.',
    ],
    link: { href: 'https://devpost.com/software/food-oasis-irp89a', label: 'View on Devpost' },
    award: '1st place',
    tags: ['Web', 'Hackathon'],
    featured: false,
  },
  {
    slug: 'hour-tracking',
    title: 'Hour Tracking Web App',
    tool: 'Google Sheets API',
    date: '2024',
    summary: 'A real-time tool that automates employee hour tracking.',
    description:
      'A real-time data-management web app built to improve scheduling efficiency, automating ' +
      'employee hour tracking with the Google Sheets API.',
    highlights: ['Automated employee hour tracking using the Google Sheets API.'],
    link: { href: 'https://github.com/WrenVin/Hour-Tracking-Web-App', label: 'View on GitHub' },
    tags: ['Web', 'Automation'],
    featured: false,
  },
];

// Display order for the featured grid, most important for the portfolio first.
// Edit this list to reorder; any featured project not listed falls to the end.
const FEATURED_ORDER = [
  'vision-zero-houston',
  'bikeshare-equity-siting',
  'commute-civic-engagement',
  'downtown-land-use',
  'transit-equity-frequency',
  'amenity-equity',
  'diemen-zuid-walkability',
  'midtown-complete-streets',
  'campus-bike-parking',
  'istanbul-seismic-vulnerability',
  'netherlands-photo-heatmap',
  'mars-rover-mapping',
];
const orderIndex = (slug: string) => {
  const i = FEATURED_ORDER.indexOf(slug);
  return i === -1 ? Number.MAX_SAFE_INTEGER : i;
};

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => orderIndex(a.slug) - orderIndex(b.slug));
export const otherProjects = projects.filter((p) => !p.featured);
