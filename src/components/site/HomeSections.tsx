import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Check,
  ChevronDown,
  Clock3,
  FileCheck,
  Fish,
  Globe,
  IndianRupee,
  LifeBuoy,
  MessageCircle,
  Plane,
  Quote,
  Sailboat,
  ShieldCheck,
  Ship,
  Star,
  TreePalm,
  Users,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { FreshWater, QuickAnswers } from "./FreshWater";
import { DishMenu } from "./DishMenu";
import { FAQ } from "./Pages";
import { BUSINESS } from "@/lib/resort-data";

const L = "/images/location/";
const WA =
  "https://wa.me/918368540965?text=" +
  encodeURIComponent("Hi Seashore Beach Resort, I would like a quote.");

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  accent,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  accent?: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="scroll-mt-24 px-4 py-10 sm:px-6 sm:py-14"
    >
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-lagoon-deep">
            {eyebrow}
            <span aria-hidden className="h-px w-12 bg-amber" />
          </p>
          <h2
            id={`${id}-h`}
            className="mt-3 max-w-3xl font-display display-tight text-[clamp(2rem,5vw,3.5rem)]"
          >
            {title}{" "}
            {accent && (
              <span className="font-script text-[1.15em] tracking-normal text-lagoon-deep normal-case">
                {accent}
              </span>
            )}
          </h2>
          {intro && <p className="mt-4 max-w-2xl text-muted-foreground">{intro}</p>}
        </Reveal>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

const QuoteButton = ({ label = "Request Quote" }: { label?: string }) => (
  <a
    href={WA}
    target="_blank"
    rel="noopener noreferrer"
    className="lift inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground"
  >
    <MessageCircle className="size-4" aria-hidden />
    {label}
  </a>
);

const KPIS: [LucideIcon, string, string][] = [
  [BedDouble, "3 Deluxe Rooms", "Beachfront homestay"],
  [Users, "2 guests / room", "Kids below 7 stay free"],
  [Clock3, "8 AM – 8 AM", "Check-in to check-out"],
  [IndianRupee, "₹2,000 advance", "Confirms your booking"],
];

const EXPLORE = [
  {
    title: "Deluxe Stay",
    badge: "Meal package stay",
    note: "Air-conditioned rooms with attached bathroom, steps from the sand.",
    src: "/images/resort/seashore-beach-resort-deluxe-double-bedroom.webp",
    to: "/stays",
    tall: true,
  },
  {
    title: "Malabar Dining",
    badge: "In the package",
    note: "Breakfast, lunch and dinner, home-style.",
    src: L + "traditional-lakshadweep-coastal-cuisine-seashore-resort.webp",
    to: "/dining",
    tall: false,
  },
  {
    title: "Kalpitty Excursion",
    badge: "In the package",
    note: "Island trip with glass-bottom boat and turtle watching.",
    src: L + "agatti-island-aerial-lagoon-view-lakshadweep.webp",
    to: "/packages",
    tall: true,
  },
  {
    title: "Watersports",
    badge: "Kayaking & snorkelling",
    note: "In the package. Scuba is an extra charge.",
    src: L + "agatti-island-coral-reef-snorkeling-lakshadweep.webp",
    to: "/experiences",
    tall: false,
  },
] as const;

const STEPS: [LucideIcon, string, string][] = [
  [
    MessageCircle,
    "Send your dates",
    "Share dates and guest count on WhatsApp for a seasonal quote.",
  ],
  [
    IndianRupee,
    "₹2,000 advance confirms",
    "Full refund for cancellation more than 7 days before check-in.",
  ],
  [
    Plane,
    "Fly in, check in 8 AM",
    "Airport transfer is part of the 3N/4D package. Share your flight details.",
  ],
];
const PERMIT = [
  ["Entry permit", "Required", "Required, separate from C-Form"],
  ["C-Form", "Not applicable", "Approved at this homestay"],
  ["Permit fee", "Separate from package", "Separate from package"],
  ["Assistance", "Available on request", "Available on request"],
] as const;

const DAYS = [
  [
    "Arrive on Agatti",
    "Airport pickup, Andhan Beach, Lagoon Beach sunset, Eastern Side Embarkation Jetty.",
    "agatti-beach-sunrise-boat-view-seashore-resort",
  ],
  [
    "Kalpitty and Lagoon",
    "Kalpitty Island, glass-bottom boat, turtle watching.",
    "sea-turtle-swimming-agatti-lagoon-lakshadweep",
  ],
  [
    "Water Activities",
    "Kayaking and snorkelling.",
    "agatti-island-coral-reef-snorkeling-lakshadweep",
  ],
  ["Departure", "Breakfast and airport drop.", "agatti-island-aerial-lagoon-view-lakshadweep"],
] as const;
const INCLUDED = [
  "Deluxe Room stay",
  "Breakfast, lunch and dinner",
  "Glass-bottom boat",
  "Kayaking and snorkelling",
  "Airport transfer",
  "Permit assistance",
];

const EXPERIENCES: [LucideIcon, string, string][] = [
  [Waves, "Agatti Lagoon", "Island experience"],
  [TreePalm, "Kalpitty Island", "In the package"],
  [LifeBuoy, "Turtle Point", "Subject to conditions"],
  [Ship, "Glass-Bottom Boat", "In the package"],
  [Sailboat, "Kayaking", "In the package"],
  [Fish, "Snorkelling", "In the package"],
  [Waves, "Scuba Diving", "Extra charge"],
];

export const REVIEWS = [
  [
    "Parth Garg",
    "Praised the helpful host, the shoreline setting, views from the room window and the swings.",
  ],
  [
    "ANILA SHIJU",
    "Loved the sea-view homestay feel: morning views, the sound of waves, clean rooms and the food.",
  ],
  ["Harsha Jayaveeran", "Noted clean, well-kept rooms, a peaceful atmosphere and beach views."],
  ["Dini Joby", "Mentioned the room scenery, food and service, and thanked the host family."],
  ["Nidhin O", "Highlighted beach-view rooms, supportive staff and the variety at meals."],
  ["Ajith", "Highlighted the water activities and adventure options around Agatti."],
] as const;
const REVIEW_THEMES = [
  "Beachfront location & views",
  "Clean, comfortable rooms",
  "Homestyle food",
  "Helpful host & staff",
  "Water activities",
];
const Stars = ({ className = "size-4" }: { className?: string }) => (
  <span className="flex gap-0.5" role="img" aria-label="Rated 5 out of 5">
    {[0, 1, 2, 3, 4].map((i) => (
      <Star key={i} className={`${className} fill-amber text-amber`} aria-hidden />
    ))}
  </span>
);

export function Overview() {
  const [day, setDay] = useState(0);
  const [title, detail, photo] = DAYS[day] ?? DAYS[0];
  return (
    <>
      <section aria-label="Your stay at a glance" className="px-4 pt-8 sm:px-6">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-3 lg:grid-cols-[repeat(4,1fr)_auto]">
          {KPIS.map(([Icon, metric, caption], i) => (
            <Reveal key={metric} delay={i * 0.06}>
              <article className="glass h-full rounded-3xl p-4 sm:p-5">
                <span className="grid size-10 place-items-center rounded-full bg-lagoon/15 text-lagoon-deep">
                  <Icon className="size-5" aria-hidden />
                </span>
                <p className="mt-3 font-display text-base leading-tight sm:text-lg">{metric}</p>
                <p className="mt-1 text-xs text-muted-foreground">{caption}</p>
              </article>
            </Reveal>
          ))}
          <div className="col-span-2 flex items-center lg:col-span-1">
            <QuoteButton />
          </div>
        </div>
        <p className="mx-auto mt-3 max-w-[1200px] text-xs text-muted-foreground">
          Extra-guest terms confirmed in quote. Permit and scuba billed separately.
        </p>
      </section>

      <Section id="explore" eyebrow="Explore the island" title="Stay, dine," accent="drift.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          {EXPLORE.map((e, i) => (
            <Reveal
              key={e.title}
              delay={i * 0.07}
              className={
                i === 0
                  ? "lg:row-span-2"
                  : i === 2
                    ? "lg:col-start-3 lg:row-span-2 lg:row-start-1"
                    : "lg:col-start-2"
              }
            >
              <Link
                to={e.to}
                className={`glass lift group relative flex h-full overflow-hidden rounded-3xl ${e.tall ? "flex-col" : "flex-row"}`}
              >
                <span
                  className={`relative block shrink-0 overflow-hidden ${e.tall ? "h-56 w-full lg:h-auto lg:min-h-72 lg:flex-1" : "w-32 sm:w-36"}`}
                >
                  <img
                    src={e.src}
                    alt={`${e.title} at Seashore Beach Resort`}
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="glass absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase">
                    {e.badge}
                  </span>
                </span>
                <span className="block min-w-0 flex-1 px-5 pt-4 pb-12">
                  <span className="block font-display text-xl leading-tight">{e.title}</span>
                  <span className="mt-1.5 block text-sm text-muted-foreground">{e.note}</span>
                </span>
                <span
                  aria-hidden
                  className="absolute right-4 bottom-4 grid size-9 place-items-center rounded-full bg-card text-lagoon-deep transition-colors group-hover:bg-obsidian group-hover:text-alabaster"
                >
                  <ArrowRight className="size-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        id="arrive"
        eyebrow="How to reach · Permits · Booking"
        title="Arrive without"
        accent="the guesswork."
      >
        <Reveal>
          <article className="glass rounded-[2rem] p-6 sm:p-8">
            <h3 className="eyebrow text-lagoon-deep">Booking &amp; refund, in three steps</h3>
            <ol className="relative mt-7 grid gap-7 sm:grid-cols-3 sm:gap-5">
              <span
                aria-hidden
                className="absolute top-6 left-6 hidden h-0.5 w-[calc(100%-3rem)] bg-lagoon/50 sm:block"
              />
              <span
                aria-hidden
                className="absolute top-6 bottom-6 left-6 w-0.5 bg-lagoon/50 sm:hidden"
              />
              {STEPS.map(([Icon, t, note], i) => (
                <li key={t} className="relative flex gap-4 sm:flex-col sm:gap-0">
                  <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full bg-obsidian text-alabaster ring-4 ring-card">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0 sm:mt-4">
                    <span className="eyebrow block text-lagoon-deep">Step {i + 1}</span>
                    <span className="mt-1 block font-display text-lg leading-tight">{t}</span>
                    <span className="mt-1.5 block text-sm text-muted-foreground">{note}</span>
                  </span>
                </li>
              ))}
            </ol>
          </article>
        </Reveal>
        <Reveal delay={0.08}>
          <article className="glass mt-4 overflow-hidden rounded-[2rem]">
            <h3 className="eyebrow flex items-center gap-2.5 px-6 pt-6 text-lagoon-deep sm:px-8">
              <ShieldCheck className="size-4" aria-hidden /> Entry permit vs C-Form
            </h3>
            <div className="overflow-x-auto px-3 pt-4 pb-3 sm:px-5">
              <table className="w-full min-w-[19rem] border-separate border-spacing-0 text-left text-sm">
                <thead>
                  <tr>
                    <th scope="col" className="w-[26%] rounded-tl-2xl bg-card/60 px-3 py-3 sm:px-4">
                      <span className="sr-only">Requirement</span>
                    </th>
                    <th scope="col" className="bg-lagoon/15 px-3 py-3 font-semibold sm:px-4">
                      <span className="inline-flex items-center gap-1.5">
                        <FileCheck className="size-4 shrink-0 text-lagoon-deep" aria-hidden />{" "}
                        Indian guests
                      </span>
                    </th>
                    <th
                      scope="col"
                      className="rounded-tr-2xl bg-card/60 px-3 py-3 font-semibold sm:px-4"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Globe className="size-4 shrink-0 text-lagoon-deep" aria-hidden /> Foreign
                        guests
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  {PERMIT.map(([row, indian, foreign], i) => (
                    <tr key={row} className={i % 2 ? "bg-card/40" : "bg-card/70"}>
                      <th
                        scope="row"
                        className="px-3 py-3 align-top text-xs font-bold tracking-wider text-foreground uppercase sm:px-4"
                      >
                        {row}
                      </th>
                      <td className="px-3 py-3 align-top sm:px-4">{indian}</td>
                      <td className="px-3 py-3 align-top sm:px-4">{foreign}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="flex flex-wrap items-center gap-x-5 gap-y-2 px-6 pb-6 text-sm text-muted-foreground sm:px-8">
              <span>Entry permit is subject to authority approval.</span>
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-lagoon-deep hover:underline"
              >
                Share flight details on WhatsApp <ArrowRight className="size-4" aria-hidden />
              </a>
              <Link
                to="/travel"
                className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-lagoon-deep hover:underline"
              >
                Read travel guide <ArrowRight className="size-4" aria-hidden />
              </Link>
            </p>
          </article>
        </Reveal>
      </Section>

      <Section
        id="stay"
        eyebrow="3 Deluxe Rooms"
        title="Beachfront"
        accent="deluxe rooms."
        intro="3 Deluxe Rooms, 2 guests per room, 8 AM to 8 AM, children below 7 free, meal-included stay."
      >
        <Reveal>
          <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <figure className="relative min-h-72 overflow-hidden rounded-[2rem]">
              <img
                src="/images/resort/seashore-beach-resort-ac-bedroom-window-view.webp"
                alt="Deluxe Room bedroom with window view at Seashore Beach Resort"
                loading="lazy"
                className="absolute inset-0 size-full object-cover"
              />
              <figcaption className="glass-dark absolute inset-x-3 bottom-3 rounded-2xl p-4 text-sm text-alabaster">
                Seen in photos: AC, attached bathroom, TV, kettle tray, mini-fridge, wardrobe,
                vanity, study desk, outdoor seating, lagoon-facing dining. Amenities may vary by
                room.
              </figcaption>
            </figure>
            <div className="flex flex-col gap-4">
              <FreshWater />
              <Link
                to="/stays"
                className="glass lift flex items-center justify-between rounded-3xl px-6 py-5 font-semibold"
              >
                See the rooms <ArrowRight className="size-5 text-lagoon-deep" aria-hidden />
              </Link>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section id="package" eyebrow="The package" title="3 nights /" accent="4 days.">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-obsidian p-5 text-alabaster sm:p-8">
            <img
              src={`${L}${photo}.webp`}
              alt=""
              aria-hidden
              loading="lazy"
              className="absolute inset-0 -z-10 size-full object-cover opacity-35"
            />
            <div role="group" aria-label="Choose a day" className="flex flex-wrap gap-2">
              {DAYS.map((d, i) => (
                <button
                  key={d[0]}
                  aria-pressed={i === day}
                  onClick={() => setDay(i)}
                  className={`min-h-11 rounded-full px-5 text-sm font-semibold transition-colors ${i === day ? "bg-primary text-primary-foreground" : "glass-dark hover:bg-alabaster/20"}`}
                >
                  Day {i + 1}
                </button>
              ))}
            </div>
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              <div className="glass-dark rounded-3xl p-6">
                <p className="eyebrow text-primary">Day {day + 1}</p>
                <h3 className="mt-2 font-display text-3xl">{title}</h3>
                <p className="mt-3 text-alabaster/85">{detail}</p>
                <img
                  src={`${L}${photo}.webp`}
                  alt={title}
                  loading="lazy"
                  className="mt-5 h-48 w-full rounded-2xl object-cover"
                />
              </div>
              <div className="glass-dark flex flex-col rounded-3xl p-6">
                <p className="eyebrow text-primary">In the package</p>
                <ul className="mt-4 grid gap-2.5 text-sm sm:grid-cols-2">
                  {INCLUDED.map((x) => (
                    <li key={x} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                      {x}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-alabaster/75">
                  Good to know: permit fee and scuba are extra. Activities depend on weather and sea
                  conditions.
                </p>
                <a
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lift mt-auto inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-whatsapp px-6 text-sm font-semibold text-alabaster"
                >
                  <MessageCircle className="size-4" aria-hidden /> WhatsApp Request Quote
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section
        id="dining"
        eyebrow="Malabar dining"
        title="Eaten like family,"
        accent="three times a day."
      >
        <Reveal>
          <DishMenu />
        </Reveal>
      </Section>

      <Section id="experiences" eyebrow="Experiences" title="The lagoon is" accent="the itinerary.">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {EXPERIENCES.map(([Icon, t, d], i) => (
            <li key={t}>
              <Reveal delay={(i % 4) * 0.05} className="h-full">
                <div className="glass lift flex h-full items-center gap-3 rounded-3xl p-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-lagoon/15 text-lagoon-deep">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-base leading-tight">{t}</span>
                    <span className="block text-xs text-muted-foreground">{d}</span>
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <Link
          to="/experiences"
          className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-lagoon-deep hover:underline"
        >
          All experiences <ArrowRight className="size-4" aria-hidden />
        </Link>
      </Section>
    </>
  );
}

export function ReviewsBody() {
  return (
    <div className="grid items-start gap-4 lg:grid-cols-[0.82fr_1.18fr]">
      <Reveal>
        <article className="rounded-[2rem] bg-obsidian p-7 text-alabaster sm:p-9">
          <p className="eyebrow text-amber">Guest rating summary</p>
          <p className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-2">
            <span className="font-display text-[clamp(3.5rem,10vw,5.5rem)] leading-none">5.0</span>
            <span className="pb-2">
              <Stars className="size-5" />
              <span className="mt-1.5 block text-sm text-alabaster/70">Rated 5.0 on Google</span>
            </span>
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {REVIEW_THEMES.map((t) => (
              <li key={t} className="glass-dark rounded-full px-3.5 py-1.5 text-sm">
                {t}
              </li>
            ))}
          </ul>
          <a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lift mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground"
          >
            Read reviews on Google <ArrowUpRight className="size-4" aria-hidden />
          </a>
          <p className="mt-5 text-xs text-alabaster/60">
            Highlights here are summarised from guest reviews on Google.
          </p>
        </article>
      </Reveal>
      <ul className="grid gap-3 sm:grid-cols-2">
        {REVIEWS.map(([name, text], i) => (
          <li key={name}>
            <Reveal delay={(i % 2) * 0.08} className="h-full">
              <article className="glass lift relative h-full overflow-hidden rounded-3xl p-6">
                <Quote aria-hidden className="absolute -top-2 -right-2 size-16 text-lagoon/15" />
                <Stars />
                <p className="mt-3.5 text-muted-foreground">{text}</p>
                <p className="mt-4 font-semibold [overflow-wrap:anywhere]">{name}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Reviews() {
  return (
    <Section id="reviews" eyebrow="Guest reviews" title="Guests rate it" accent="five stars.">
      <ReviewsBody />
    </Section>
  );
}

export function Faq() {
  return (
    <Section id="faq" eyebrow="Questions" title="Before you ask," accent="answered.">
      <QuickAnswers />
      <div className="grid gap-2.5 lg:grid-cols-2">
        {FAQ.map(([q, a]) => (
          <details key={q} className="glass group rounded-3xl open:shadow-lg">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3.5 font-semibold [&::-webkit-details-marker]:hidden">
              {q}
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-lagoon/15 text-lagoon-deep transition-transform group-open:rotate-180">
                <ChevronDown className="size-4" aria-hidden />
              </span>
            </summary>
            <p className="px-5 pb-5 text-sm text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
