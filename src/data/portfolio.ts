import { projects } from "./projects";

// The lead project sits above the grid with its interactive map.
export const lead = {
  project: projects.find((p) => p.slug === "vision-zero-houston")!,
  caption:
      "Residents can search 421,679 crash records by street. A companion study used street imagery to identify high-risk roads missing from Houston’s safety map.",
};

// Each homepage caption accompanies a crop from the original project. The
// "racks" crop draws the campus map in place of a cover image.
export const selection = [
  {
    slug: "bikeshare-equity-siting",
    caption:
      "A new layout for Houston’s 123 bike share stations could more than double the number of residents within a five-minute walk. A second layout prioritized underserved neighborhoods.",
    cover: "bike-share-heights.png",
    crop: "heights",
  },
  {
    slug: "commute-civic-engagement",
    caption:
      "Two portraits of 41 University of Houston students trace how they get to campus and explore whether those with longer commutes take part in civic life less often.",
    cover: "road-to-campus-portrait.jpg",
    crop: "campus",
  },
  {
    slug: "campus-bike-parking",
    caption:
      "I counted every bike rack at the University of Houston. One in five spaces was in use, while racks at the library and classroom buildings overflowed.",
    cover: "",
    crop: "racks",
  },
].map((entry) => ({ ...entry, project: projects.find((p) => p.slug === entry.slug)! }));

export const topics: Record<string, string> = {
  "vision-zero-houston": "Transportation safety",
  "bikeshare-equity-siting": "Network analysis",
  "midtown-complete-streets": "Street design",
  "transit-equity-frequency": "Transit access",
  "downtown-land-use": "Land use",
  "campus-bike-parking": "Field research",
  "amenity-equity": "Food access",
  "istanbul-seismic-vulnerability": "Spatial analysis",
  "mars-rover-mapping": "Cartography",
  "netherlands-photo-heatmap": "Personal geography",
  "diemen-zuid-walkability": "Walkability",
  "commute-civic-engagement": "Survey research",
  "no-higher-no-wider-i10": "Advocacy",
  "miles-to-victory": "Data science",
  "food-oasis": "Food access",
  "hour-tracking": "Development",
};
export const year = (date: string) => date.match(/20\d{2}/g)?.at(-1) ?? date;
