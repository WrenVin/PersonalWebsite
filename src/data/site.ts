export const site = {
  name: 'Vincent Wren',
  tagline: 'Urban planning and spatial analysis',
  intro: 'I’m a computer science student at the University of Houston. My work explores how street design and public investment shape everyday travel.',
  location: 'Houston, TX',
  email: 'wrenvin@gmail.com',
  resume: '/resume.pdf',
  links: {
    github: 'https://github.com/WrenVin',
    linkedin: 'https://www.linkedin.com/in/vincent-wren',
    orcid: 'https://orcid.org/0009-0002-7667-1620',
  },
  // Privacy-friendly analytics. Sign up free at goatcounter.com, pick a code
  // (e.g. "vincentwren"), and put it here; the tracking script only renders
  // when this is non-empty.
  goatcounter: '',
};

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: 'GIS & spatial analysis',
    items: [
      'ArcGIS Pro',
      'ArcGIS CityEngine',
      'QGIS',
      'ArcGIS Online',
      'Field Maps',
      'Network Analyst',
      'GeoAI',
      'Kepler.gl',
      'Georeferencing',
      'Network screening (HSM)',
      'Crash cost analysis',
      'Location-allocation',
      'arcpy / ArcGIS Pro map series',
    ],
  },
  {
    label: 'Statistics & machine learning',
    items: [
      'Negative binomial regression',
      'Machine learning',
      'Computer vision (SegFormer, Faster R-CNN)',
      'Causal DAGs',
      'Survey design & distribution',
      'Data cleaning',
      'Correlation analysis',
    ],
  },
  {
    label: 'Data sources',
    items: ['TxDOT CRIS', 'GTFS', 'OpenStreetMap', 'Census / ACS data'],
  },
  {
    label: 'Programming',
    items: [
      'Python',
      'PyTorch',
      'JavaScript',
      'Java',
      'C++',
      'Git / GitHub',
    ],
  },
  {
    label: 'Visualization & cartography',
    items: [
      'Data portraits',
      'Cartographic design',
      'Isotype charts',
      '3D visualization',
    ],
  },
  {
    label: 'Collaboration & leadership',
    items: [
      'Team leadership',
      'Mentoring & tutoring',
      'Public storytelling',
      'Community advocacy',
      'Cross-disciplinary teamwork',
      'Human-centered design',
    ],
  },
  {
    label: 'Languages',
    items: ['English (native)', 'Dutch (intermediate)'],
  },
];

export type Experience = {
  org: string;
  role: string;
  dates: string;
  location?: string;
  notes: string[];
};

export const experience: Experience[] = [
  {
    org: 'Farm&City (Vision Zero Texas)',
    role: 'Crash Data and Mapping Intern',
    dates: 'Sep 2026 – Present',
    location: 'Austin, TX (Remote)',
    notes: [
      'Developed a statewide road safety ranking so legislators could compare the cost of crashes with the cost of congestion.',
      'Analyzed 2.76 million crashes across 82,000 miles of major roads and ranked 5,960 corridors by annual crash cost per mile.',
      'Used ArcGIS Pro and ArcPy to automate production of 181 maps showing the highest-risk corridors in each Texas House and Senate district.',
      'Found that 10% of major-road miles carry 61% of the state’s traffic fatalities and serious injuries.',
      'Presented the findings to staff from 15 legislative offices at a Texas Capitol traffic safety briefing (Nov. 5, 2026).',
    ],
  },
  {
    org: 'Pharis Fellowship',
    role: 'Research Fellow, UH Honors College & HPE Data Science Institute',
    dates: 'May 2026 – Aug 2026',
    location: 'Houston, TX',
    notes: [
      'Built the Houston Crash Data Dashboard with Council Member Panzarella’s office. The public can search 421,000+ crash records across 66,900 street segments by street, district, neighborhood, and travel mode.',
      'Quantified crash concentration: half of Houston’s traffic deaths and serious injuries occur on 2% of street-miles.',
      'Developed a proactive street-design risk model (negative binomial regression with computer-vision features from street imagery) that captured 51% of held-out severe crashes vs 46% for the City’s High Injury Network at matched mileage.',
      'Identified roughly 300 miles of streets outside Houston’s High Injury Network where the model indicated elevated crash risk.',
      'Sole author of a paper accepted for presentation at the TRB 2027 Annual Meeting.',
    ],
  },
  {
    org: 'Lazarus Energy',
    role: 'Graduate Intern',
    dates: 'Oct 2023 – May 2026',
    location: 'Houston, TX',
    notes: [
      'Led 36 students through Project Invent, a year-long human-centered design program, as teams built inventions for real users.',
      'Mentored teams through the full engineering design process, from research to pitch.',
      'Earned the Project Invent Pioneer Award for program leadership; student teams won $1,500 in prizes.',
      'Developed a real-time data management web app to improve scheduling efficiency.',
      'Automated employee hour tracking using the Google Sheets API.',
    ],
  },
  {
    org: 'City of Houston',
    role: 'TechConnect Intern',
    dates: 'Jun 2024 – Aug 2024',
    location: 'Houston, TX',
    notes: [
      'Facilitated STEM activities for youth to promote digital equity in under-resourced areas.',
      'Collaborated with professionals at TechConnect Fairs; earned Apple Teacher certification.',
    ],
  },
];

export type Leadership = {
  org: string;
  role: string;
  dates: string;
  note: string;
  link?: { href: string; label: string };
  /** Listed under “Earlier roles” on the homepage. */
  earlier?: boolean;
};

export const leadership: Leadership[] = [
  {
    org: 'No Higher No Wider I-10',
    role: 'Founding Member & Website Manager',
    dates: 'Feb 2024 – Present',
    note: 'Collected letters with other coalition members in support of new public space over I-10 in Cottage Grove.',
    link: { href: '/projects/no-higher-no-wider-i10/', label: 'About the campaign' },
  },
  {
    org: 'BikeHouston',
    role: 'GearShifter Advocate & Volunteer',
    dates: 'Jan 2024 – Present',
    note: 'Cleared debris from bike lanes and helped build a dashboard that maps Houston’s cycling network and crashes.',
  },
  {
    org: 'CEA CAPA',
    role: 'Alumni Ambassador and Featured National Storyteller',
    dates: 'Feb 2026',
    note: 'Published a featured narrative on Dutch cycling infrastructure and study abroad for The Forum Annual Conference.',
    link: { href: '/writing/transformation/', label: 'Read “Transformation”' },
  },
  {
    org: 'Gehl',
    role: 'Volunteer Field Data Collector',
    dates: 'Oct 2024',
    note: 'Collected observational data for the Downtown Houston Public Life Survey.',
  },
  {
    org: 'CodeCoogs',
    role: 'Events Coordinator Intern',
    dates: 'Sep 2024 – Dec 2024',
    note: 'Managed room bookings and scheduling for the university’s competitive programming organization.',
    earlier: true,
  },
  {
    org: 'CougarCS',
    role: 'Tutor',
    dates: 'Aug 2023 – Aug 2024',
    note: 'Tutored students in introductory Python and C++ courses at the University of Houston.',
    earlier: true,
  },
  {
    org: 'FIRST Robotics Competition, Team 5892 Energy HEROs',
    role: 'Captain & Programming Lead',
    dates: 'Oct 2021 – May 2023',
    note: 'Led the team to the State competition and won the FRC Autonomous Award; wrote the Java code controlling the robot.',
    earlier: true,
  },
  {
    org: 'NASA High School Aerospace Scholars',
    role: 'Omega Team Lead',
    dates: 'Oct 2021 – Feb 2022',
    note: 'Led an eight-person team designing a lunar south-pole habitat as part of an Artemis-focused program.',
    earlier: true,
  },
];

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  status: string;
  links: { href: string; label: string }[];
};

export const publications: Publication[] = [
  {
    title: 'Quantifying What Houston’s High Injury Network Misses with a Validated Design-Risk Model',
    authors: 'Vincent Wren (sole author)',
    venue: 'Transportation Research Board 106th Annual Meeting, Washington, D.C., Jan. 2027',
    status: 'Accepted for presentation',
    links: [
      { href: '/research/vision-zero-trb-paper.pdf', label: 'Read the paper (PDF)' },
      { href: 'https://wrenvin.github.io/PharisFellowshipVisionZero/vision-zero.html', label: 'Live dashboard' },
      { href: 'https://orcid.org/0009-0002-7667-1620', label: 'ORCID' },
    ],
  },
];

export const education = [
  {
    org: 'University of Houston',
    detail: 'Honors B.S. in Computer Science, minors in Architecture and Data & Society',
    dates: 'Expected May 2027',
    note: 'GPA 3.74',
  },
  {
    org: 'Vrije Universiteit Amsterdam',
    detail: 'Computer Science Exchange Student',
    dates: 'Jan 2025 – Jun 2025',
    note: '',
  },
];

export const honors = [
  'Provost Undergraduate Research Scholarship',
  'Houston Livestock Show and Rodeo Scholarship',
  'Pharis Fellowship',
  'Project Invent Pioneer Award',
];
