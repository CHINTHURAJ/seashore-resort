export const IMG = {
  exterior: "/images/resort/seashore-beach-resort-exterior-outdoor-seating.webp",
  acBedroom: "/images/resort/seashore-beach-resort-ac-bedroom-window-view.webp",
  lagoonAerial: "/images/resort/seashore-beach-resort-private-beach-palm-trees.webp",
  candlelit: "/images/resort/seashore-beach-resort-beachfront-dining-table.webp",
  villa: "/images/resort/seashore-beach-resort-cottage-exterior-side-view.webp",
  loungers: "/images/resort/seashore-beach-resort-ocean-view-sun-loungers.webp",
  palms: "/images/resort/seashore-beach-resort-private-beach-palm-trees.webp",
  dining: "/images/resort/seashore-beach-resort-beachfront-dining-table.webp",
  loungersLagoon: "/images/resort/seashore-beach-resort-ocean-view-sun-loungers.webp",
  cottage: "/images/resort/seashore-beach-resort-cottage-exterior-side-view.webp",
  deluxe: "/images/resort/seashore-beach-resort-deluxe-double-bedroom.webp",
  family: "/images/resort/seashore-beach-resort-family-room-interior.webp",
  bathroom: "/images/resort/seashore-beach-resort-modern-attached-bathroom.webp",
  fridge: "/images/resort/seashore-beach-resort-mini-fridge-coffee-station.webp",
  hallway: "/images/resort/seashore-beach-resort-hallway-corridor-entrance.webp",
};

/** Maps the `image` key stored in the database to a CDN URL. */
const PACKAGE_IMAGES: Record<string, string> = { cottage: IMG.deluxe, tide: IMG.candlelit };
export const packageImage = (key: string) =>
  PACKAGE_IMAGES[key] ?? (key.startsWith("http") || key.startsWith("/") ? key : IMG.exterior);

export type BillingType = "nightly" | "package";
export interface ResortPackage {
  id: string;
  code: string;
  title: string;
  headline: [string, string];
  basePrice: number;
  pricePending?: boolean;
  unitLabel: string;
  billingType: BillingType;
  description: string;
  bg: string;
  accent: string;
  image: string;
  specs: string[];
}

export const SEED_PACKAGES: ResortPackage[] = [
  {
    id: "cottage",
    code: "01 • DELUXE ROOM",
    title: "Deluxe Room",
    headline: ["DELUXE", "ROOM."],
    basePrice: 0,
    pricePending: true,
    bg: "#061b18",
    accent: "#34d399",
    unitLabel: "Seasonal Tariff • Request Quote",
    billingType: "nightly",
    image: IMG.deluxe,
    description: "One of 3 Deluxe Rooms for 2 guests each. Amenities may vary by room.",
    specs: ["2 Guests", "Air Conditioning", "Attached Bathroom"],
  },
  {
    id: "discover-paradise",
    code: "02 • 4 DAYS / 3 NIGHTS",
    title: "3N/4D Meal-Included Package",
    headline: ["DISCOVER", "PARADISE."],
    basePrice: 0,
    pricePending: true,
    bg: "#061b18",
    accent: "#34d399",
    unitLabel: "Seasonal Tariff • Request Quote",
    billingType: "package",
    image: IMG.palms,
    description:
      "Airport transfer, Kalpitty, glass-bottom boat, kayaking and snorkelling. Permit fee and scuba are extra.",
    specs: ["Meals Included", "Kalpitty Island", "Water Activities"],
  },
];

export type GalleryFilter = "All" | "Beachfront" | "AC Bedrooms" | "Amenities" | "Bathrooms";
export const GALLERY_FILTERS: GalleryFilter[] = [
  "All",
  "Beachfront",
  "AC Bedrooms",
  "Amenities",
  "Bathrooms",
];
export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  filter: Exclude<GalleryFilter, "All">;
  tall?: boolean;
}

export const GALLERY: GalleryItem[] = [
  {
    id: "g1",
    src: "/images/resort/seashore-beach-resort-exterior-outdoor-seating.webp",
    title: "Outdoor seating outside the property",
    alt: "Outdoor seating outside the property, Seashore Beach Resort, Agatti",
    filter: "Beachfront",
  },
  {
    id: "g2",
    src: "/images/resort/seashore-beach-resort-cottage-exterior-side-view.webp",
    title: "Side view of the white cottage",
    alt: "Side view of the white cottage, Seashore Beach Resort, Agatti",
    filter: "Beachfront",
  },
  {
    id: "g3",
    src: "/images/resort/seashore-beach-resort-beachfront-dining-table.webp",
    title: "Dining table by the beach",
    alt: "Dining table by the beach, Seashore Beach Resort, Agatti",
    filter: "Beachfront",
  },
  {
    id: "g4",
    src: "/images/resort/seashore-beach-resort-ocean-view-sun-loungers.webp",
    title: "Wooden table and chairs facing the sea",
    alt: "Wooden table and chairs facing the sea, Seashore Beach Resort, Agatti",
    filter: "Beachfront",
  },
  {
    id: "g5",
    src: "/images/resort/seashore-beach-resort-private-beach-palm-trees.webp",
    title: "Hammock and palm trees by the beach",
    alt: "Hammock and palm trees by the beach, Seashore Beach Resort, Agatti",
    filter: "Beachfront",
  },
  {
    id: "g6",
    src: "/images/resort/seashore-beach-resort-ac-bedroom-window-view.webp",
    title: "Bedroom with window view",
    alt: "Bedroom with window view, Seashore Beach Resort, Agatti",
    filter: "AC Bedrooms",
  },
  {
    id: "g7",
    src: "/images/resort/seashore-beach-resort-deluxe-double-bedroom.webp",
    title: "Double bedroom",
    alt: "Double bedroom, Seashore Beach Resort, Agatti",
    filter: "AC Bedrooms",
  },
  {
    id: "g8",
    src: "/images/resort/seashore-beach-resort-standard-double-bedroom.webp",
    title: "Bedroom with a double bed",
    alt: "Bedroom with a double bed, Seashore Beach Resort, Agatti",
    filter: "AC Bedrooms",
  },
  {
    id: "g9",
    src: "/images/resort/seashore-beach-resort-family-room-interior.webp",
    title: "Guest room interior",
    alt: "Guest room interior, Seashore Beach Resort, Agatti",
    filter: "AC Bedrooms",
  },
  {
    id: "g10",
    src: "/images/resort/seashore-beach-resort-spacious-bedroom-suite.webp",
    title: "Bedroom interior",
    alt: "Bedroom interior, Seashore Beach Resort, Agatti",
    filter: "AC Bedrooms",
  },
  {
    id: "g11",
    src: "/images/resort/seashore-beach-resort-ac-room-wooden-furniture.webp",
    title: "Double bed with towel swans",
    alt: "Double bed with towel swans, Seashore Beach Resort, Agatti",
    filter: "AC Bedrooms",
  },
  {
    id: "g12",
    src: "/images/resort/seashore-beach-resort-clean-double-bed-accommodation.webp",
    title: "Made-up double bed",
    alt: "Made-up double bed, Seashore Beach Resort, Agatti",
    filter: "AC Bedrooms",
  },
  {
    id: "g13",
    src: "/images/resort/seashore-beach-resort-queen-bed-room-view.webp",
    title: "Room view with bed",
    alt: "Room view with bed, Seashore Beach Resort, Agatti",
    filter: "AC Bedrooms",
  },
  {
    id: "g14",
    src: "/images/resort/seashore-beach-resort-guest-bedroom-ambience.webp",
    title: "Guest bedroom",
    alt: "Guest bedroom, Seashore Beach Resort, Agatti",
    filter: "AC Bedrooms",
  },
  {
    id: "g15",
    src: "/images/resort/seashore-beach-resort-double-bed-room-interior.webp",
    title: "Double bed room interior",
    alt: "Double bed room interior, Seashore Beach Resort, Agatti",
    filter: "AC Bedrooms",
  },
  {
    id: "g16",
    src: "/images/resort/seashore-beach-resort-bedroom-wall-tv-unit.webp",
    title: "Wall-mounted TV unit",
    alt: "Wall-mounted TV unit, Seashore Beach Resort, Agatti",
    filter: "Amenities",
  },
  {
    id: "g17",
    src: "/images/resort/seashore-beach-resort-vanity-mirror-dressing-area.webp",
    title: "Mirror and dressing area",
    alt: "Mirror and dressing area, Seashore Beach Resort, Agatti",
    filter: "Amenities",
  },
  {
    id: "g18",
    src: "/images/resort/seashore-beach-resort-mini-fridge-coffee-station.webp",
    title: "Mini fridge and drinks area (may vary by room)",
    alt: "Mini fridge and drinks area (may vary by room), Seashore Beach Resort, Agatti",
    filter: "Amenities",
  },
  {
    id: "g19",
    src: "/images/resort/seashore-beach-resort-complimentary-tea-kettle-tray.webp",
    title: "Kettle tray (may vary by room)",
    alt: "Kettle tray (may vary by room), Seashore Beach Resort, Agatti",
    filter: "Amenities",
  },
  {
    id: "g20",
    src: "/images/resort/seashore-beach-resort-study-desk-sea-breeze-window.webp",
    title: "Desk beside a window",
    alt: "Desk beside a window, Seashore Beach Resort, Agatti",
    filter: "Amenities",
  },
  {
    id: "g21",
    src: "/images/resort/seashore-beach-resort-bedside-table-interior.webp",
    title: "Bedside table with hair dryer",
    alt: "Bedside table with hair dryer, Seashore Beach Resort, Agatti",
    filter: "Amenities",
  },
  {
    id: "g22",
    src: "/images/resort/seashore-beach-resort-wooden-wardrobe-closet.webp",
    title: "Wooden wardrobe",
    alt: "Wooden wardrobe, Seashore Beach Resort, Agatti",
    filter: "Amenities",
  },
  {
    id: "g23",
    src: "/images/resort/seashore-beach-resort-tall-wooden-storage-wardrobe.webp",
    title: "Tall storage wardrobe",
    alt: "Tall storage wardrobe, Seashore Beach Resort, Agatti",
    filter: "Amenities",
  },
  {
    id: "g24",
    src: "/images/resort/seashore-beach-resort-hallway-corridor-entrance.webp",
    title: "Entrance corridor",
    alt: "Entrance corridor, Seashore Beach Resort, Agatti",
    filter: "Amenities",
  },
  {
    id: "g25",
    src: "/images/resort/seashore-beach-resort-modern-attached-bathroom.webp",
    title: "Attached bathroom",
    alt: "Attached bathroom, Seashore Beach Resort, Agatti",
    filter: "Bathrooms",
  },
  {
    id: "g26",
    src: "/images/resort/seashore-beach-resort-shower-toilet-facility.webp",
    title: "Shower and toilet",
    alt: "Shower and toilet, Seashore Beach Resort, Agatti",
    filter: "Bathrooms",
  },
  {
    id: "g27",
    src: "/images/resort/seashore-beach-resort-attached-bathroom-washbasin.webp",
    title: "Double bedroom with wall art",
    alt: "Double bedroom with wall art, Seashore Beach Resort, Agatti",
    filter: "AC Bedrooms",
  },
];

export const OCCUPANCY = [
  { id: "couple", label: "2 Guests / Room", multiplier: 1.0 },
  { id: "family", label: "Family of 4", multiplier: 1.65 },
  { id: "fullboard", label: "Full Board All-Inclusive", multiplier: 1.3 },
] as const;

export const BUSINESS = {
  name: "Seashore Beach Resort",
  handle: "@seashorebeach_resort",
  instagram: "https://www.instagram.com/seashorebeach_resort/",
  address: "Airport Road, Agatti Island, Lakshadweep 682553, India",
  whatsapp: "918368540965",
  email: "beachresortseashore@gmail.com",
  manager: "Mr Nisarbinrahman",
  mapsUrl: "https://maps.app.goo.gl/HdB8bwcp1EZ7Natc6",
  plusCode: "R5WQ+J7, Agatti, Lakshadweep 682553",
};
