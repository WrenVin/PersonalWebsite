export type Project = {
  slug: string;
  title: string;
  tool: string;
  date: string;
  /** Project page introduction and metadata. */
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
  studyFigure?: 'land';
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
      'A public dashboard for exploring 421,679 Houston crash records and a study of the streets missing from the city’s High Injury Network.',
    description: `Residents can look up a street, neighborhood, or council district, filter crashes by travel mode and time of day, and print a report for their council office. The dashboard covers 66,922 street segments across Houston.

Houston’s High Injury Network identifies streets where crashes have killed or seriously injured the most people. The companion study tested whether street design could help identify other streets where people face similar risks.

A negative binomial regression model combined street characteristics with features extracted from 59,261 street images using computer vision. The model used crash records through 2021 for training and a separate set from 2023 to mid-2026 for testing. A second test left out entire council districts to see how well the model performed in unfamiliar neighborhoods.

At equal mileage, the streets the model flagged accounted for 51% of severe crashes in the test period, compared with 46% for the city’s network. That gap is within the range of sampling uncertainty, so the study concludes that the two maps performed comparably. Each finds streets the other misses. During the test period, 574 severe crashes occurred on streets the model flagged outside the city’s network.

The interactive map compares the city’s 2022 network with a proposal developed after testing. This final proposal, the Concept Proactive Safety Network, uses the full dataset to group high-risk segments into corridors. It shares 304 miles with the city’s network and adds 301 miles.

The Pharis Fellowship at the University of Houston Honors College and HPE Data Science Institute supported this work in partnership with the office of Council Member Joseph Panzarella. The Transportation Research Board accepted the resulting single-author paper for presentation at its 2027 Annual Meeting.`,
    highlights: [
      'Built a public citywide dashboard making 421,679 crash records across 66,922 street segments explorable by street, district, neighborhood, mode, and time.',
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
      'Two proposals for a Houston bike share network compare the reach of 123 stations and the neighborhoods they would serve.',
    description: `Houston BCycle closed in 2024. Its 2021 network of 123 stations provided a starting point for testing how much location alone could change access to bike share.

The first scenario placed stations to maximize the number of people within a five-minute walk. Using the pedestrian network and 2020 Census population counts, the model put 197,385 residents within reach of a station, up from 74,304 under the 2021 layout.

The second scenario gave more weight to underserved neighborhoods. An equity score combined poverty, demographics, and vehicle availability from the American Community Survey. Using that score shifted stations toward the East End, Third Ward, and Southeast Houston.

The University of Houston’s Provost Undergraduate Research Scholarship funded the study. Donna Kacmar of the Hines College of Architecture served as faculty mentor.`,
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
      'A street redesign for Midtown Houston makes room for walking, cycling, and bus service within the existing property lines.',
    description: `On a block between Louisiana and Smith, each of the five traffic lanes measures twelve feet across. The sidewalks measure just four and a half feet.

The CityEngine model doubles the width of the sidewalks and adds a six-foot protected bike lane and a ten-foot bus lane. Two ten-foot lanes remain for general traffic.

The drawings show what fits in the available space. Estimating the effects on traffic and bus service would require a separate study.`,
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
      'A map of Houston neighborhoods within a quarter-mile walk of frequent METRO service.',
    description: `A nearby bus stop can mean a long wait if the route runs infrequently. METRO’s published schedules identify which routes offer frequent service.

The map pairs walking distances to those routes with Census block group populations. It shows where residents can reach frequent service on foot and where gaps in the network leave neighborhoods farther away.`,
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
      'Roads and parking occupy nearly three quarters of the downtown Houston study area.',
    description: `A comparison of roads, parking, sidewalks, and parks draws on data from the City of Houston, the Houston-Galveston Area Council, and OpenStreetMap. Measurements in ArcGIS Pro put roads and parking at 71.9% of the study area and sidewalks and parks at 9.2%.

Those figures count only the ground beneath each parking garage. A separate 3D view shows how much parking extends above street level.`,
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
    title: 'Enough Racks, Wrong Places',
    tool: 'ArcGIS Field Maps',
    date: 'Oct 2025 – Dec 2026',
    summary:
      'A count of every bike rack at the University of Houston found one in five spaces in use, while racks at the library and classroom buildings overflowed. I proposed moving racks before buying more.',
    description: `One Thursday in October 2025, I walked to all 74 bike racks on campus between noon and 2 p.m. and counted what was parked there. The racks held 443 bikes and scooters in 2,248 spaces.

Six racks were at or over capacity. All of them were small racks at the library or a classroom building. Thirteen others were empty. Residence halls hold more than half of the spaces on campus, and 13% of those were in use.

In November 2026, I returned to the core of campus. Five sites appeared in both counts. The library went from 30 bikes and scooters to 46 in the same 25 spaces. Across the five sites, the total rose from 78 to 136, and the share that were scooters rose from 62% to 85%.

To see when parking matters most, I estimated how many students are in each building every 15 minutes, using 3,389 class sections from the Fall 2026 schedule. The Tuesday and Thursday peak comes at 11:30 a.m., with about 11,500 students in class. The schedule did a poor job of predicting which racks fill up, so the proposal uses it to time the counts and relies on the counts themselves to decide which racks to move.

I wrote the project as a proposal to UH Parking and Transportation Services for a Data & Society course, and presented it in December 2026 to classmates playing the university’s micromobility task force. It asks for $2,880 to pay a student worker. They would count every rack 12 times, day and night, in spring 2027. Racks would move over the summer, and a second round of counts in the fall would show whether it worked.

The evidence so far is two midday counts by one person. They show a pattern, but they cannot show how full the residence hall racks get overnight. The university has not funded the study.`,
    highlights: [
      'Counted bikes and scooters at 74 racks with ArcGIS Field Maps on a weekday between noon and 2 p.m.',
      'Found 443 bikes and scooters in 2,248 spaces, with six racks at or over capacity and 13 empty.',
      'Recounted five sites a year later and found 74% more bikes and scooters.',
      'Estimated students in 46 buildings every 15 minutes from 3,389 class sections.',
      'Proposed a $2,880 study to decide which racks to move, based on peak demand and an 85% occupancy target.',
    ],
    stat: { value: '20%', label: 'of 2,248 spaces were in use when six racks were full or overflowing' },
    links: [
      { href: '/research/enough-racks-proposal.pdf', label: 'Read the proposal (PDF)' },
      { href: '/research/enough-racks-slides.pdf', label: 'See the slides (PDF)' },
    ],
    images: [
      { src: '/images/projects/campus-library-rack.jpg', alt: 'Scooters and bikes parked at the M.D. Anderson Library on November 12, 2026.' },
      { src: '/images/projects/campus-railing-scooters.jpg', alt: 'Scooters locked to a stair railing at the Classroom and Business Building on November 12, 2026. This entrance has no rack.' },
      { src: '/images/projects/campus-melcher-rack.jpg', alt: 'The rack between Melcher Hall and the Classroom and Business Building on November 12, 2026, with 48 bikes and scooters in 40 spaces.' },
    ],
    tags: ['Field Research', 'Survey Design', 'Python', 'OpenStreetMap', 'Campus Planning'],
    featured: true,
  },
  {
    slug: 'amenity-equity',
    title: 'Equitable Access to Everyday Services',
    tool: 'QGIS',
    date: 'Summer 2025',
    summary:
      'A Harris County study compares the distribution of grocery stores, playgrounds, and three other types of amenities across neighborhoods.',
    description: `Of the 150 grocery stores in the study, two were in majority-Black census block groups. About 7.9% of the county’s population lived in those block groups.

The analysis matched locations to Census demographics in QGIS. Grocery stores showed the widest gap among the five types of amenities. The counts describe what lies inside each block group. They leave open how far residents travel to shop across neighborhood boundaries.`,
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
      'A district map of Istanbul shows where strong ground shaking could affect the most people under a full rupture of the North Anatolian Fault.',
    description: `The index multiplies a hazard score based on projected ground shaking by an exposure score based on each district’s 2022 population.

The tallest red areas on the map indicate the highest combined scores. The index compares districts under one earthquake scenario. It cannot predict damage to individual buildings.`,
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
      'A print map follows NASA’s Perseverance rover across an ancient river delta in Jezero Crater.',
    description: `A cyan line traces the rover’s turns against satellite imagery of the Martian surface. The ArcGIS Pro layout uses imagery and basemaps from USGS, NASA/JPL, ESA, HRSC, and Esri.`,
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
      'A map of 13,000 photographs from a semester in the Netherlands, overlaid with the routes of two long-distance bike tours.',
    description: `Photo coordinates plotted in Kepler.gl form bright clusters around Amsterdam, Rotterdam, and Utrecht. Between the cities, the photographs trace much thinner lines.

GPS tracks from the Tour de Nederland and Tour de Flanders show the full routes. The clusters along them mark the stops that drew the most attention.`,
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
      'Walking times from a student apartment in Diemen-Zuid show which everyday errands fit within a fifteen-minute walk.',
    description: `Each band follows streets and footpaths for five, ten, or fifteen minutes from the apartment. ArcGIS Network Analyst calculated the routes using a pedestrian network built from OpenStreetMap.

Grocery stores, cafés, and pharmacies appear alongside the walking times so each errand can be compared from the same starting point.`,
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
      'Two data portraits explore the relationship between the time students spend getting to campus and their participation in civic life.',
    description: `For a Data & Society project, Kaylee Gallardo and Vincent Wren surveyed 41 University of Houston undergraduates about their commutes and civic activities.

The first portrait, drawn in Python, groups students by where they live and how they get to class. Each fork separates the groups. A road’s width shows the number of students in the group, and its length shows their average commute time.

In the second portrait, Constellations of Civic Life, each star represents one student. Its position shows the student’s commute time and civic engagement score. In this small sample, the two measures showed little evidence of a linear relationship (r = 0.08, p = 0.74).`,
    highlights: [
      'Designed and distributed a survey, then cleaned and analyzed 41 responses in Python.',
      'Built “The Road to Campus,” a branching road-map portrait encoding commute time and ridership by transport mode.',
      'Built “Constellations of Civic Life,” mapping each student by commute time and civic-engagement index (PCA).',
      'Found no significant link between commute time and civic engagement (r = 0.08, p = 0.74).',
    ],
    stat: { value: '41', label: 'University of Houston undergraduates surveyed' },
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
    tool: 'Founding Member & Website Manager',
    date: 'Feb 2024 – Present',
    summary:
      'A Houston coalition advocating for alternatives to widening Interstate 10.',
    description: `In Cottage Grove, one proposal would build a deck over part of I-10. The space above the freeway could give neighbors a place to gather and a way to cross between parts of the neighborhood.

As a founding member of the coalition, I helped collect dozens of letters in support of the proposal. My ongoing role is to maintain the campaign website, where residents can learn about the expansion plans and the alternatives.`,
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
      'An analysis of travel distance and team performance in Major League Baseball.',
    description: `This Rice Datathon project examined whether teams that traveled farther performed differently from those with shorter trips.`,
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
      'A web app for finding food in neighborhoods with limited grocery access.',
    description: `Built during Katy Youth Hacks in 2023, Food Oasis won first place in the competition.`,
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
    summary:
      'A web app that keeps employee hours up to date for scheduling.',
    description: `The app uses the Google Sheets API to record hours automatically and update the scheduling data in real time.`,
    highlights: ['Automated employee hour tracking using the Google Sheets API.'],
    link: { href: 'https://github.com/WrenVin/Hour-Tracking-Web-App', label: 'View on GitHub' },
    tags: ['Web', 'Automation'],
    featured: false,
  },
];

// Reading order for the Next project links. Homepage selections live in portfolio.ts.
// Edit this list to reorder; any featured project not listed falls to the end.
const FEATURED_ORDER = [
  'vision-zero-houston',
  'bikeshare-equity-siting',
  'commute-civic-engagement',
  'campus-bike-parking',
  'downtown-land-use',
  'transit-equity-frequency',
  'amenity-equity',
  'diemen-zuid-walkability',
  'midtown-complete-streets',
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
