export type SpideyEventType =
  | "sighting"
  | "trailer"
  | "premiere"
  | "fan-event"
  | "archive";

export type SpideyEventStatus = "upcoming" | "past" | "live" | "featured";

export type SpideyEvent = {
  id: string;
  title: string;
  type: SpideyEventType;
  status: SpideyEventStatus;
  city: string;
  country: string;
  lat: number;
  lng: number;
  date: string;
  description: string;
  image?: string;
  trailerUrl?: string;
  sourceUrl?: string;
};

/**
 * Illustrative, hand-authored records only. They are intentionally not live
 * sightings or ticketing claims; replace this module through lib/api.ts later.
 */
export const spideyEvents: SpideyEvent[] = [
  {
    id: "nyc-brand-new-day",
    title: "Queens Web Watch: Trailer Signal",
    type: "trailer",
    status: "featured",
    city: "New York City",
    country: "USA",
    lat: 40.7128,
    lng: -74.006,
    date: "2026-08-22",
    description:
      "Illustrative launch signal for the fan-made tracker. Open the Web Watch channel to view the official trailer.",
    image: "/assets/tarantula.jpg",
    trailerUrl: "https://www.youtube-nocookie.com/embed/lE2QTE64r0w",
  },
  {
    id: "queens-rooftop",
    title: "Queens Rooftop Fan Signal",
    type: "fan-event",
    status: "upcoming",
    city: "Queens",
    country: "USA",
    lat: 40.7282,
    lng: -73.7949,
    date: "2026-08-28",
    description: "Demo record for a community watch-party beacon near Spider-Man's home borough.",
    image: "/assets/boomerang.jpg",
  },
  {
    id: "la-web-watch",
    title: "Los Angeles Web Watch Relay",
    type: "fan-event",
    status: "upcoming",
    city: "Los Angeles",
    country: "USA",
    lat: 34.0522,
    lng: -118.2437,
    date: "2026-09-03",
    description: "Illustrative west-coast signal where fan crews tune into the tracker together.",
    image: "/assets/hand.jpg",
  },
  {
    id: "london-premiere",
    title: "London Multiverse Night",
    type: "premiere",
    status: "upcoming",
    city: "London",
    country: "United Kingdom",
    lat: 51.5072,
    lng: -0.1276,
    date: "2026-09-10",
    description: "Fictional premiere-style alert included to demonstrate major-event marker treatment.",
    image: "/assets/scorpion.jpg",
  },
  {
    id: "tokyo-tracker",
    title: "Tokyo Web Signal Exchange",
    type: "trailer",
    status: "live",
    city: "Tokyo",
    country: "Japan",
    lat: 35.6762,
    lng: 139.6503,
    date: "2026-08-18",
    description: "A sample live-status media beacon; it is an illustrative UI record, not a real event.",
    image: "/assets/tarantula.jpg",
  },
  {
    id: "mumbai-fan-radar",
    title: "Mumbai Fan Radar Check-in",
    type: "fan-event",
    status: "upcoming",
    city: "Mumbai",
    country: "India",
    lat: 19.076,
    lng: 72.8777,
    date: "2026-09-18",
    description: "Demonstration event record for the tracker timeline's upcoming filter.",
    image: "/assets/boomerang.jpg",
  },
  {
    id: "chennai-archive",
    title: "Chennai Archive: Web Sighting",
    type: "archive",
    status: "past",
    city: "Chennai",
    country: "India",
    lat: 13.0827,
    lng: 80.2707,
    date: "2026-07-12",
    description: "An archived sample signal, retained to demonstrate muted historical marker treatment.",
    image: "/assets/unknown.jpg",
  },
  {
    id: "sao-paulo-swing",
    title: "São Paulo Swing Signal",
    type: "sighting",
    status: "past",
    city: "São Paulo",
    country: "Brazil",
    lat: -23.5505,
    lng: -46.6333,
    date: "2026-07-26",
    description: "Fictional historical sighting data used only for the tracker interaction demo.",
    image: "/assets/punisher.jpg",
  },
  {
    id: "paris-webwatch",
    title: "Paris Web Watch Archive",
    type: "archive",
    status: "past",
    city: "Paris",
    country: "France",
    lat: 48.8566,
    lng: 2.3522,
    date: "2026-06-30",
    description: "Illustrative archived media record with a recovered Web Watch transmission.",
    image: "/assets/hand.jpg",
  },
];
