import { projects } from "./projects";

// Each homepage caption accompanies a crop from the original project.
export const selection = [
  {
    slug: "vision-zero-houston",
    title: "Houston Crash Data Dashboard",
    location: "Houston",
    caption:
      "I used computer vision to flag high-risk streets missing from Houston’s safety map. Those streets saw 574 severe crashes during the study’s test period.",
    cover: "/maps/base.webp",
    crop: "vision",
  },
  {
    slug: "netherlands-photo-heatmap",
    title: "A semester in 13,000 photos",
    location: "The Netherlands",
    caption:
      "I mapped the coordinates of my photos alongside the GPS tracks from two bike tours. The tracks show where I rode. The photos show where I stopped to look.",
    cover: "netherlands-photo-heatmap.jpg",
    crop: "netherlands",
  },
  {
    slug: "istanbul-seismic-vulnerability",
    title: "Mapping earthquake exposure",
    location: "Istanbul",
    caption:
      "I combined population counts with projected ground shaking to see which districts would be most exposed in a major earthquake.",
    cover: "istanbul-vulnerability.jpg",
    crop: "istanbul",
  },
  {
    slug: "bikeshare-equity-siting",
    title: "Where should bike share go?",
    location: "Houston",
    caption:
      "I moved 123 stations in a model of Houston’s former bike share system. The number of residents within a five-minute walk rose from 74,304 to 197,385.",
    cover: "bike-share-heights.png",
    crop: "heights",
  },
  {
    slug: "midtown-complete-streets",
    title: "A different street for Midtown",
    location: "Houston",
    caption:
      "I redrew a block in CityEngine to see whether wider sidewalks, a protected bike lane and a dedicated bus lane would fit between the existing property lines.",
    cover: "midtown-3-transformed.jpg",
    crop: "midtown",
  },
  {
    slug: "commute-civic-engagement",
    title: "The road to campus",
    location: "University of Houston",
    caption:
      "A classmate and I surveyed 41 students. I drew their commutes in Python. Road width shows how many students made each trip. Length shows how long it took.",
    cover: "road-to-campus-portrait.jpg",
    crop: "campus",
  },
].map((entry) => ({ ...entry, project: projects.find((p) => p.slug === entry.slug)! }));

export const topics: Record<string, string> = {
  "vision-zero-houston": "Transportation safety",
  "bikeshare-equity-siting": "Bike share",
  "midtown-complete-streets": "Street design",
  "transit-equity-frequency": "Transit access",
  "downtown-land-use": "Land use",
  "campus-bike-parking": "Field research",
  "amenity-equity": "Food access",
  "istanbul-seismic-vulnerability": "Spatial analysis",
  "mars-rover-mapping": "Cartography",
  "netherlands-photo-heatmap": "Personal geography",
  "diemen-zuid-walkability": "Walkability",
  "commute-civic-engagement": "Data visualization",
  "no-higher-no-wider-i10": "Advocacy",
  "miles-to-victory": "Data science",
  "food-oasis": "Food access",
  "hour-tracking": "Development",
};
export const year = (date: string) => date.match(/20\d{2}/)?.[0] ?? date;
