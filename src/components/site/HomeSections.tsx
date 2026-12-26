import { useState, type ReactNode } from "react";
import { FAQ } from "./Pages";

const L = "/images/location/";
const WA =
  "https://wa.me/918368540965?text=" +
  encodeURIComponent("Hi Seashore Beach Resort, I would like a quote.");
const card = "rounded-3xl border border-border bg-white/85 p-5 backdrop-blur";
const BENTO = [
  [
    "Deluxe Stay",
    "Meal Package Stay",
    "/images/resort/seashore-beach-resort-deluxe-double-bedroom.webp",
  ],
  ["Kalpitty Excursion", "In the Package", L + "agatti-island-aerial-lagoon-view-lakshadweep.webp"],
  [
    "Malabar Dining",
    "In the Package",
    L + "traditional-lakshadweep-coastal-cuisine-seashore-resort.webp",
  ],
  [
    "Watersports",
    "Kayaking & Snorkelling in Package",
    L + "agatti-island-coral-reef-snorkeling-lakshadweep.webp",
  ],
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
const MENU = {
  Breakfast: "Dosa, idli, puttu, poori, idiyappam, appam, upma, bread and butter",
  Lunch: "Steamed Rice, Fish Curry, Chicken Curry, Dal Curry, mixed vegetable curry",
  Dinner: "Chapati, Butter Chicken, Paneer Butter Masala, Steamed Rice, Dal Curry",
};
const EXPERIENCES = [
  ["Agatti Lagoon", "Island experience"],
  ["Kalpitty Island", "In the package"],
  ["Turtle Point", "Subject to conditions"],
  ["Glass-Bottom Boat", "In the package"],
  ["Kayaking", "In the package"],
  ["Snorkelling", "In the package"],
  ["Scuba Diving", "Extra charge"],
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="ocean-bg px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="mb-6 font-display text-3xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}
function Cards({
  items,
  cols = "sm:grid-cols-2 lg:grid-cols-4",
}: {
  items: string[][];
  cols?: string;
}) {
  return (
    <div className={`grid grid-cols-2 gap-3 ${cols}`}>
      {items.map(([t, d]) => (
        <div key={t} className={card}>
          <h3 className="font-display text-lg">{t}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{d}</p>
        </div>
      ))}
    </div>
  );
}
const Cta = () => (
  <a
    href={WA}
    target="_blank"
    rel="noopener noreferrer"
    className="mt-5 inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground"
  >
    Request Quote
  </a>
);

export function Overview() {
  const [day, setDay] = useState(0);
  const [meal, setMeal] = useState<keyof typeof MENU>("Breakfast");
  const [title, detail, photo] = DAYS[day] ?? DAYS[0];
  const tab = (on: boolean) =>
    `rounded-full px-4 py-2 text-sm font-semibold ${on ? "bg-obsidian text-white" : "bg-white"}`;
  return (
    <>
      <Section id="facts" title="Your stay at a glance">
        <Cards
          items={[
            ["3", "Deluxe Rooms"],
            ["2", "Guests / Room"],
            ["8 AM", "to 8 AM"],
            ["₹2,000", "Advance"],
          ]}
        />
        <p className="mt-3 text-sm">
          Extra-guest terms confirmed in quote. Permit and scuba billed separately.
        </p>
        <Cta />
      </Section>
      <Section id="explore" title="Explore the Island">
        <div className="grid gap-3 md:grid-cols-4">
          {BENTO.map(([t, pill, src], i) => (
            <figure
              key={t}
              className={`${card} ${i < 2 ? "md:col-span-2" : "md:col-span-2 lg:col-span-2"}`}
            >
              <img
                src={src}
                alt={t}
                loading="lazy"
                className={`w-full rounded-2xl object-cover ${i < 2 ? "h-64" : "h-40"}`}
              />
              <figcaption className="mt-3 font-display text-xl">
                {t} <span className="text-sm">· {pill}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-3 text-sm">Scuba and permit fee extra.</p>
      </Section>
      <Section id="arrive" title="Arrive without the guesswork">
        <Cards
          cols="lg:grid-cols-3"
          items={[
            ["1. Send dates", "On WhatsApp"],
            ["2. Confirm", "₹2,000 advance"],
            ["3. Full refund note", "Cancellation more than 7 days before check-in"],
            ["Indian guests", "Entry permit applies. Assistance available, fee separate."],
            [
              "Foreign guests",
              "C-Form approved. Entry permit is separate and subject to authority approval.",
            ],
          ]}
        />
        <p className="mt-3 flex flex-wrap gap-4 text-sm underline">
          <a href={WA}>Share flight details on WhatsApp</a>
          <a href="/travel">Read travel guide</a>
        </p>
      </Section>
      <Section id="stay" title="Beachfront Deluxe Rooms">
        <p>
          3 Deluxe Rooms, 2 guests per room, 8 AM to 8 AM, children below 7 free, meal-included
          stay.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Seen in photos: AC, attached bathroom, TV, kettle tray, mini-fridge, wardrobe, vanity,
          study desk, outdoor seating, lagoon-facing dining. Amenities may vary by room.
        </p>
      </Section>
      <Section id="package" title="3 nights / 4 days">
        <div className="rounded-3xl bg-obsidian/95 p-5 text-white">
          <div className="flex flex-wrap gap-2 text-obsidian">
            {DAYS.map((d, i) => (
              <button
                key={d[0]}
                aria-pressed={i === day}
                onClick={() => setDay(i)}
                className={
                  i === day ? "rounded-full bg-primary px-4 py-2 text-sm font-semibold" : tab(false)
                }
              >
                Day {i + 1}
              </button>
            ))}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="font-display text-2xl">{title}</h3>
              <p className="mt-2">{detail}</p>
              <p className="mt-4 text-sm">
                In the package: stay, three meals, glass-bottom boat, kayaking, snorkelling, airport
                transfer, permit assistance.
              </p>
              <p className="mt-2 text-sm">
                Good to know: permit fee and scuba are extra. Activities depend on weather and sea
                conditions.
              </p>
            </div>
            <img
              src={`${L}${photo}.webp`}
              alt={title}
              loading="lazy"
              className="h-64 w-full rounded-2xl object-cover"
            />
          </div>
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-full bg-whatsapp px-6 py-3 font-semibold text-obsidian"
          >
            WhatsApp Request Quote
          </a>
        </div>
      </Section>
      <Section id="dining" title="Malabar Dining">
        <div className="flex gap-2">
          {(Object.keys(MENU) as (keyof typeof MENU)[]).map((m) => (
            <button
              key={m}
              aria-pressed={m === meal}
              onClick={() => setMeal(m)}
              className={tab(m === meal)}
            >
              {m}
            </button>
          ))}
        </div>
        <p className="mt-4">{MENU[meal]}. Menus rotate and fish depends on the catch.</p>
        <img
          src={BENTO[2][2]}
          alt="Lakshadweep coastal cuisine, illustrative of the region"
          loading="lazy"
          className="mt-4 h-64 w-full rounded-3xl object-cover"
        />
      </Section>
      <Section id="experiences" title="Experiences">
        <Cards items={EXPERIENCES} />
      </Section>
    </>
  );
}

export function Reviews() {
  return (
    <Section id="reviews" title="5.0 on Google">
      <Cards
        cols="lg:grid-cols-3"
        items={[
          ["Parth Garg", "Helpful owner, sea-shore location, window views and swings."],
          ["ANILA SHIJU", "Morning sea views, waves, clean rooms and food."],
          ["Harsha Jayaveeran", "Clean rooms, peaceful atmosphere, beach views."],
          ["Dini Joby", "Room scenery, food and service."],
          ["Nidhin O", "Beach-view rooms, supportive staff, meal variety."],
          ["Ajith", "Water activities in Agatti."],
        ]}
      />
    </Section>
  );
}

export function Faq() {
  return (
    <Section id="faq" title="Before you ask">
      {FAQ.map(([q, a]) => (
        <details key={q} className={`${card} mb-2`}>
          <summary className="cursor-pointer font-semibold">{q}</summary>
          <p className="mt-2 text-sm">{a}</p>
        </details>
      ))}
    </Section>
  );
}
