import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Brand } from "./Brand";
import { SocialLinks, PAGE_LINKS } from "./SiteNav";
import {
  UtensilsCrossed,
  Bath,
  Compass,
  MapPin,
  ArrowUpRight,
  Instagram,
  MessageCircle,
} from "lucide-react";
import { BUSINESS } from "@/lib/resort-data";
import { useResortStore } from "@/lib/resort-store";
import { ArrowDot } from "./Hero";

const AMENITIES = [
  {
    id: "dining",
    icon: UtensilsCrossed,
    t: "Beachside Dining",
    d: "Open-air ocean dining with fresh catch, island seafood, and sunset tables.",
  },
  {
    id: "baths",
    icon: Bath,
    t: "Modern Baths & Amenities",
    d: "Attached baths, mini-fridge, tea kettle, TV, wardrobe, vanity.",
  },
  {
    id: "concierge",
    icon: Compass,
    t: "Island Concierge",
    d: "Ask about airport pickup, boat trips, kayaking and permit guidance. Availability and arrangements to confirm.",
  },
];

function MapFallback() {
  return (
    <div className="flex size-full flex-col justify-center gap-3 bg-alabaster p-8 text-foreground">
      <MapPin className="size-8 text-lagoon-deep" aria-hidden />
      <p className="font-display text-xl">Seashore Beach Resort</p>
      <p className="text-muted-foreground">{BUSINESS.address}</p>
      <a
        href={BUSINESS.mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
      >
        Open in Google Maps <ArrowUpRight className="size-4" />
      </a>
    </div>
  );
}
export function Amenities() {
  const highlight = useResortStore((s) => s.highlight);
  const setHighlight = useResortStore((s) => s.setHighlight);
  const setDrawer = useResortStore((s) => s.setDrawer);
  useEffect(() => {
    if (!highlight) return;
    const t = setTimeout(() => setHighlight(null), 2500);
    return () => clearTimeout(t);
  }, [highlight, setHighlight]);
  return (
    <section
      id="amenities"
      aria-labelledby="amen-h"
      className="mx-auto max-w-[1400px] scroll-mt-4 px-4 pt-16 sm:px-6"
    >
      <p className="eyebrow text-lagoon-deep">AMENITIES & LOCATION</p>
      <h2
        id="amen-h"
        className="mt-2 font-display display-tight text-4xl text-slate-950 sm:text-5xl"
      >
        Island comforts,
        <br />
        at your own pace.
      </h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {AMENITIES.map(({ id, icon: I, t, d }) => (
          <article
            key={id}
            className={`rounded-2xl bg-white p-6 shadow-sm transition-all duration-500 ${highlight === id ? "ring-2 ring-lagoon -translate-y-1 shadow-xl" : ""}`}
          >
            <span className="grid size-12 place-items-center rounded-full bg-lagoon/20 text-lagoon-deep">
              <I className="size-6" aria-hidden />
            </span>
            <h3 className="mt-4 text-lg font-bold text-slate-950">{t}</h3>
            <p className="mt-1 text-sm text-slate-500">{d}</p>
          </article>
        ))}
      </div>
      <div className="mt-4 grid overflow-hidden rounded-3xl bg-white shadow-sm lg:grid-cols-[1fr_2fr]">
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
          <div>
            <p className="text-[11px] font-bold tracking-[0.22em] text-slate-400">FIND US</p>
            <p className="mt-2 font-display text-2xl text-slate-950">Airport Road, Agatti Island</p>
            <p className="text-slate-500">Lakshadweep 682553, India</p>
            <ul className="mt-5 space-y-2 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-lagoon" />
                Seashore Beach Resort
              </li>
              <li className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-lagoon-deep" />
                Agatti Airport (AGX) — pickup timing to confirm
              </li>
            </ul>
          </div>
          <Link
            to="/contact"
            className="flex w-fit items-center gap-3 rounded-full bg-primary py-1.5 pr-1.5 pl-5 text-sm font-semibold text-primary-foreground lift"
          >
            Get in Touch <ArrowDot />
          </Link>
        </div>
        <div className="relative isolate z-0 h-[360px] lg:h-[420px]">
          <MapFallback />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const setDrawer = useResortStore((s) => s.setDrawer);
  return (
    <footer id="contact" className="p-2 pt-16 sm:p-4 sm:pt-16">
      <div className="rounded-3xl border border-border bg-alabaster px-6 py-12 text-foreground shadow-sm sm:px-10">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Link to="/" aria-label="Seashore home">
              <Brand large />
            </Link>
            <p className="text-xs tracking-[0.3em] text-muted-foreground">
              BEACH RESORT • AGATTI
              <span className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm tracking-normal">
                {["dining", "reviews", "instagram", "privacy", "terms", "travel-agents"].map(
                  (p) => (
                    <a key={p} href={`/${p}`} className="capitalize underline">
                      {p}
                    </a>
                  ),
                )}
              </span>
            </p>
            <p className="mt-6 font-script text-3xl text-lagoon-deep">
              Steps from the sea, miles from stress.
            </p>
          </div>
          <address className="not-italic text-sm text-muted-foreground">
            <p className="mb-2 text-[11px] font-bold tracking-[0.22em] text-slate-400">ADDRESS</p>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-lagoon-deep"
            >
              {BUSINESS.address}
            </a>
          </address>
          <div className="text-sm">
            <p className="mb-2 text-[11px] font-bold tracking-[0.22em] text-slate-400">CONNECT</p>
            <SocialLinks />
            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li>
                <a
                  href={BUSINESS.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-lagoon-deep"
                >
                  <Instagram className="size-4" aria-hidden />
                  {BUSINESS.handle}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-lagoon-deep"
                >
                  <MapPin className="size-4" aria-hidden />
                  Google Maps
                </a>
              </li>
              <li>
                <Link to="/contact" className="flex items-center gap-2">
                  <MessageCircle className="size-4" aria-hidden />
                  Contact / Visit
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <nav
          aria-label="Footer pages"
          className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground"
        >
          {PAGE_LINKS.map((p) => (
            <Link key={p.to} to={p.to} className="transition-colors hover:text-lagoon-deep">
              {p.label}
            </Link>
          ))}
          <Link to="/booking" className="text-foreground">
            Booking / Enquire
          </Link>
        </nav>
        <p className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
          © 2026 Seashore Beach Resort • Agatti Island • Enquiry only • Final terms confirmed by the
          resort
        </p>
      </div>
    </footer>
  );
}
