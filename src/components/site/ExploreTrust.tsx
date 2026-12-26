import { useRef } from "react";
import { ArrowRight, FileCheck, Plane, MessageCircle } from "lucide-react";
import { IMG, type GalleryFilter } from "@/lib/resort-data";
import { useResortStore, scrollToId } from "@/lib/resort-store";

const CARDS: { title: string; sub: string; img: string; alt: string; filter: GalleryFilter }[] = [
  {
    title: "Beachfront & Outdoors",
    sub: "Sea & palm views",
    img: IMG.loungers,
    alt: "Wooden table and chairs facing the sea",
    filter: "Beachfront",
  },
  {
    title: "AC Deluxe Rooms",
    sub: "Modern coastal interiors",
    img: IMG.acBedroom,
    alt: "AC bedroom with window view",
    filter: "AC Bedrooms",
  },
  {
    title: "Beachside Dining",
    sub: "Open-air ocean dining",
    img: IMG.dining,
    alt: "Beachfront dining table",
    filter: "Beachfront",
  },
  {
    title: "In-Room Comforts",
    sub: "Modern baths & amenities",
    img: IMG.bathroom,
    alt: "Modern attached bathroom",
    filter: "Bathrooms",
  },
];

export function ExploreStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const setFilter = useResortStore((s) => s.setFilter);
  return (
    <section
      id="explore"
      aria-labelledby="explore-h"
      className="mx-auto max-w-[1400px] px-4 pt-10 sm:px-6"
    >
      <h2
        id="explore-h"
        className="flex items-center gap-4 text-xs font-bold tracking-[0.22em] text-slate-700"
      >
        EXPLORE BY EXPERIENCE TYPE <span className="h-0.5 w-16 bg-lagoon" />
      </h2>
      <div className="mt-5 flex items-center gap-4">
        <div ref={ref} className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c) => (
            <button
              key={c.title}
              onClick={() => {
                setFilter(c.filter);
                scrollToId("gallery");
              }}
              className="flex items-center gap-4 rounded-xl bg-white p-3 text-left shadow-sm lift focus-visible:ring-2 focus-visible:ring-lagoon"
            >
              <img
                src={c.img}
                alt={c.alt}
                loading="lazy"
                className="h-16 w-24 shrink-0 rounded-lg object-cover"
              />
              <span className="min-w-0">
                <span className="block truncate font-semibold text-slate-950">{c.title}</span>
                <span className="block truncate text-xs text-slate-500">{c.sub}</span>
              </span>
            </button>
          ))}
        </div>
        <button
          aria-label="Go to the gallery"
          onClick={() => scrollToId("gallery")}
          className="hidden size-12 shrink-0 place-items-center rounded-full border border-slate-300 bg-white hover:bg-obsidian hover:text-white lg:grid"
        >
          <ArrowRight className="size-5" />
        </button>
      </div>
    </section>
  );
}

const TRUST = [
  {
    icon: FileCheck,
    t: "Entry Permit and C-Form",
    d: "C-Form approved; the Lakshadweep entry permit is separate.",
  },
  {
    icon: Plane,
    t: "Agatti Airport (AGX) Pickup",
    d: "Airport transfer is part of the 3N/4D package.",
  },
  {
    icon: MessageCircle,
    t: "Direct WhatsApp & DM Enquiries",
    d: "Seasonal Tariff, Request Quote. ₹2,000 advance to confirm.",
  },
];
export function TrustBar() {
  return (
    <section aria-labelledby="trust-h" className="mx-auto max-w-[1400px] px-4 pt-8 sm:px-6">
      <p id="trust-h" className="mb-2 text-[11px] font-bold tracking-[0.22em] text-lagoon-deep">
        AGATTI TRAVEL & PERMIT CONCIERGE
      </p>
      <ul className="grid divide-y divide-slate-200 rounded-2xl bg-white shadow-sm md:grid-cols-3 md:divide-x md:divide-y-0">
        {TRUST.map(({ icon: I, t, d }) => (
          <li key={t} className="flex items-start gap-3 p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-lagoon/20 text-lagoon-deep">
              <I className="size-5" aria-hidden />
            </span>
            <span>
              <span className="block text-sm font-semibold text-slate-950">{t}</span>
              <span className="block text-xs text-slate-500">{d}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
