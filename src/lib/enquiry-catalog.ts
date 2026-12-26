import { SEED_PACKAGES, type ResortPackage } from "./resort-data";

export function enquiryPackages(source: ResortPackage[] = SEED_PACKAGES): ResortPackage[] {
  return source;
}
export const REELS = [
  {
    id: "home-tour",
    date: "8 Jul 2026",
    iso: "2026-07-08",
    title: "Quick Home Tour",
    description: "AC room, window opens straight to sand / palms / turquoise.",
    url: "https://www.instagram.com/reel/DahsZS7yZ3D/",
  },
  {
    id: "cottage-tour",
    date: "18 Jul 2026",
    iso: "2026-07-18",
    title: "Cottage Tour",
    description: "White cottage, blue trim, veranda, room, bathroom, hammocks + coconuts.",
    url: "https://www.instagram.com/reel/Da6swS2BcfQ/",
  },
  {
    id: "guest-moments",
    date: "16 Jul 2026",
    iso: "2026-07-16",
    title: "Guest Dinners / Jet Ski / Birthday",
    description: "Candlelit dinners, jet ski, fresh coconuts, HAPPY BIRTHDAY setups.",
    url: "https://www.instagram.com/reel/Da26j9JyYgT/",
  },
  {
    id: "four-day",
    date: "3 Jul 2026",
    iso: "2026-07-03",
    title: "4-Day Tour Package Flyer",
    description: "Four-day package flyer on Instagram.",
    url: "https://www.instagram.com/reel/DaTQTIszdfE/",
  },
  {
    id: "night-vibe",
    date: "31 Jul 2026",
    iso: "2026-07-31",
    title: "Night Vibe Cultural Dance",
    description: "Neon-green stick + bamboo pole dance on the beach.",
    url: "https://www.instagram.com/reel/DbdQvjqSafH/",
  },
];
export const ITINERARY = [
  [
    "Arrive on Agatti",
    "Airport pickup, check-in, Andhan Beach, Lagoon Beach sunset and the Eastern Side Embarkation Jetty.",
  ],
  ["Kalpitty and lagoon", "Kalpitty Island, glass-bottom boat and turtle watching."],
  ["Water activities", "Kayaking and snorkelling. Plans depend on weather and sea conditions."],
  ["Departure", "Breakfast and airport drop."],
];
