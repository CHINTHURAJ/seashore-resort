import { PageBanner } from "./InfoPage";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Check, Phone, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { BUSINESS } from "@/lib/resort-data";
import { ITINERARY, enquiryPackages } from "@/lib/enquiry-catalog";
import { useResortStore } from "@/lib/resort-store";
import { useResortPackages } from "@/hooks/use-resort-packages";
import { StayBag } from "./StayBag";
import { Gallery } from "./Gallery";
import { SocialLinks } from "./SiteNav";

function Page({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <main className="page-enter mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16">
      <Link to="/" className="text-xs font-semibold text-muted-foreground">
        SEASHORE / AGATTI ISLAND
      </Link>
      <p className="eyebrow mt-10 text-lagoon-deep">{eyebrow}</p>
      <h1 className="mt-4 max-w-4xl font-display display-tight text-[clamp(2.5rem,6vw,5rem)]">
        {title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{intro}</p>
      <div className="mt-10">
        {eyebrow !== "GALLERY" && (
          <PageBanner image="agatti-beach-sunrise-boat-view-seashore-resort" />
        )}
        {children}
      </div>
    </main>
  );
}
function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      <h2 className="font-display text-xl">{title}</h2>
      <div className="mt-4 text-sm leading-7 text-muted-foreground">{children}</div>
    </article>
  );
}
function EnquiryCTA({ id, label = "Enquire about this stay" }: { id?: string; label?: string }) {
  const navigate = useNavigate();
  const add = useResortStore((s) => s.add);
  const bag = useResortStore((s) => s.bag);
  return (
    <div className="mt-7 flex flex-wrap gap-3">
      <button
        className="flex items-center gap-3 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground lift"
        onClick={() => {
          if (id && !bag.some((l) => l.id === id)) add(id);
          void navigate({ to: "/booking" });
        }}
      >
        {label}
        <ArrowRight className="size-4" />
      </button>
      <a href="tel:+918368540965" className="social-link">
        <Phone className="size-4" />
        Call 83685 40965
      </a>
    </div>
  );
}
export function StaysPage() {
  return (
    <Page
      eyebrow="STAYS"
      title="Three Deluxe Rooms, close to the sea."
      intro="A meal-included stay with 2 guests per room. Seasonal Tariff, Request Quote."
    >
      <video
        className="mx-auto mb-6 aspect-[9/16] w-full max-w-sm rounded-3xl bg-card object-cover"
        src="/videos/seashore-beach-resort-agatti-ac-room-tour.mp4"
        poster="/videos/room-tour-poster.jpg"
        preload="metadata"
        playsInline
        controls
        aria-label="AC room tour"
      />
      <div className="grid gap-5 md:grid-cols-2">
        <Card title={"Deluxe Room"}>
          <p>
            {
              "Rooms shown include air-conditioning, attached bathroom and in-room amenities. Amenities may vary by room, please confirm your room type on WhatsApp."
            }
          </p>
        </Card>
        <Card title={"Stay details"}>
          <p>
            {
              "3 Deluxe Rooms, 2 guests per room. Check-in 8:00 AM, check-out 8:00 AM the next day. Children below 7 stay free. ₹2,000 advance to confirm."
            }
          </p>
        </Card>
      </div>
      <EnquiryCTA id="cottage" />
    </Page>
  );
}
export function CottagePage() {
  return (
    <Page
      eyebrow={"DELUXE ROOMS"}
      title={"Wake up by the water."}
      intro={"One of 3 Deluxe Rooms for 2 guests each."}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Card title={"Your room"}>
          <p>{"Air-conditioning and an attached bathroom. Amenities may vary by room."}</p>
        </Card>
        <Card title={"Stay timing"}>
          <p>{"8:00 AM check-in and 8:00 AM check-out the next day. Children below 7 free."}</p>
        </Card>
      </div>
      <EnquiryCTA id="cottage" />
    </Page>
  );
}
export function PackagesPage() {
  return (
    <Page
      eyebrow="4 DAYS / 3 NIGHTS"
      title="Discover paradise."
      intro="3 nights / 4 days, meals included. Activities depend on weather, sea conditions and permission. Seasonal Tariff, Request Quote."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {ITINERARY.map(([title, detail], i) => (
          <article key={title} className="rounded-2xl border border-border bg-card p-7">
            <p className="eyebrow text-lagoon-deep">DAY 0{i + 1}</p>
            <h2 className="mt-3 font-display text-2xl">{title}</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{detail}</p>
          </article>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Card title={"In the package"}>
          <p>
            {
              "Deluxe Room stay, breakfast, lunch and dinner, glass-bottom boat, kayaking, snorkelling, airport transfer and permit assistance."
            }
          </p>
        </Card>
        <Card title={"Good to know"}>
          <p>
            {
              "Permit fee and scuba are extra. Bangaram is currently restricted, so trips are not promised."
            }
          </p>
        </Card>
      </div>
      <EnquiryCTA id="discover-paradise" label="Enquire about the 4-day package" />
    </Page>
  );
}
export function BookingPage() {
  const packages = enquiryPackages(useResortPackages());
  return (
    <Page
      eyebrow="BOOKING / ENQUIRE"
      title="Your island enquiry."
      intro="Choose your dates, guests and stay. Send the same summary on WhatsApp or copy it for Instagram DM. No online payment and no confirmed reservation until the resort agrees."
    >
      <StayBag packages={packages} inline />
    </Page>
  );
}
export function TravelPage() {
  return (
    <Page
      eyebrow={"TRAVEL GUIDE"}
      title={"Before you come to Agatti."}
      intro={"Permit, C-Form, transfer and weather points to check before your trip."}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Card title={"Entry permit"}>
          <p>
            {
              "A Lakshadweep entry permit applies. Permit assistance is available. The fee is separate and approval rests with the authority."
            }
          </p>
        </Card>
        <Card title={"Foreign guests and C-Form"}>
          <p>{"C-Form approved for foreign guests. The Lakshadweep entry permit is separate."}</p>
        </Card>
        <Card title={"Airport transfer"}>
          <p>
            {
              "Included in the 3N/4D package. Share flight details on WhatsApp after your quote is confirmed."
            }
          </p>
        </Card>
        <Card title={"Weather and permission"}>
          <p>
            {
              "Island activities depend on weather, sea conditions and permission. Bangaram is currently restricted."
            }
          </p>
        </Card>
      </div>
      <EnquiryCTA label="Ask about my travel plans" />
    </Page>
  );
}
export function ContactPage() {
  return (
    <Page
      eyebrow="CONTACT / VISIT"
      title="Let’s plan your coast."
      intro="Speak directly with Seashore Beach Resort about dates, rooms, tours and arrival arrangements."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Card title="Airport Road, Agatti Island">
          <p className="flex items-start gap-3">
            <MapPin className="mt-1 size-5 shrink-0 text-lagoon-deep" />
            {BUSINESS.address}
          </p>
          <p className="mt-5">Plus code: {BUSINESS.plusCode}</p>
          <a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 font-semibold text-lagoon-deep"
          >
            Open in Google Maps
            <ArrowRight className="size-4" />
          </a>
        </Card>
        <Card title="Talk to the resort">
          <SocialLinks />
          <p className="mt-5">Call / WhatsApp: +91 83685 40965. Instagram: {BUSINESS.handle}.</p>
          <p className="mt-4">
            Reservation Manager: {BUSINESS.manager}. Email: {BUSINESS.email}.
          </p>
          <p className="mt-4">
            <b>Grievance contact:</b> Nisar Rahman P,{" "}
            <a href="tel:+918368540965">+91 83685 40965</a>, {BUSINESS.email}. Monday to Saturday, 9
            AM to 6 PM.
          </p>
          <Link to="/travel-agents" className="mt-4 inline-block underline">
            Travel agents
          </Link>
          <EnquiryCTA label="Send a stay enquiry" />
        </Card>
      </div>
    </Page>
  );
}
export function ExperiencesPage() {
  return (
    <Page
      eyebrow={"EXPERIENCES"}
      title={"Lagoon days, planned simply."}
      intro={"Activities depend on weather, sea conditions and permission."}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Card title={"Kalpitty Island"}>
          <p>{"In the package, with glass-bottom boat and turtle watching."}</p>
        </Card>
        <Card title={"Kayaking"}>
          <p>{"In the package."}</p>
        </Card>
        <Card title={"Snorkelling"}>
          <p>{"In the package."}</p>
        </Card>
        <Card title={"Scuba diving"}>
          <p>{"Extra charge. Price and slot are confirmed on WhatsApp."}</p>
        </Card>
      </div>
      <EnquiryCTA label="Ask about experiences" />
    </Page>
  );
}
export function GalleryPage() {
  return (
    <Page
      eyebrow="GALLERY"
      title="Real frames from Seashore."
      intro="Real photos of the property, with filters, and the resort’s Instagram reels."
    >
      <Gallery />
    </Page>
  );
}
export const FAQ = [
  [
    "What water is used in the rooms and showers?",
    "100% filtered fresh water stored in our 52-cubic underground tank. Complimentary drinking water is also included.",
  ],
  [
    "What food is included?",
    "Three meals a day: home-style breakfast such as dosa, idli, puttu and appam, then lunch and dinner. Menus rotate and fish depends on the catch.",
  ],
  [
    "What is included in the package?",
    "Deluxe Room, three daily meals, drinking water, airport transfer, glass-bottom boat, kayaking, snorkelling and permit assistance. Permit fee and scuba are extra.",
  ],
  ["How many rooms are there?", "3 Deluxe Rooms, with 2 guests per room."],
  [
    "What are check-in and check-out times?",
    "Check-in is 8:00 AM and check-out is 8:00 AM the next day.",
  ],
  [
    "Can children stay free?",
    "Children below 7 stay free. Other child terms are confirmed in your quote.",
  ],
  [
    "Are meals included?",
    "Yes. The stay is meal-included. Menus rotate and fish depends on the catch.",
  ],
  ["What is the room price?", "Seasonal Tariff applies. Request a quote on WhatsApp."],
  [
    "What advance and refund apply?",
    "₹2,000 advance. Full refund for cancellation more than 7 days before check-in.",
  ],
  [
    "Do I need a permit if I have a C-Form?",
    "Yes. The Lakshadweep entry permit is separate from C-Form, and its fee is separate.",
  ],
  ["Is scuba included?", "No. Scuba is an extra charge."],
  ["Can I visit Bangaram?", "Bangaram is currently restricted, so trips are not promised."],
] as const;
export function FAQPage() {
  return (
    <Page
      eyebrow="FREQUENT QUESTIONS"
      title="Before you pack."
      intro="Clear answers where we have them. For everything else, ask the resort directly."
    >
      <div className="space-y-3">
        {FAQ.map(([q, a]) => (
          <details key={q} className="rounded-2xl border border-border bg-card p-6">
            <summary className="cursor-pointer font-semibold">{q}</summary>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
      <EnquiryCTA label="Ask another question" />
    </Page>
  );
}
export function PoliciesPage() {
  return (
    <Page
      eyebrow={"POLICIES & PRIVACY"}
      title={"Enquire with clarity."}
      intro={"An enquiry is not a confirmed booking."}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Card title={"Booking and refund"}>
          <p>
            {
              "₹2,000 advance to confirm. Full refund for cancellation more than 7 days before check-in. Other terms are confirmed in your quote."
            }
          </p>
        </Card>
        <Card title={"Stay rules"}>
          <p>{"8:00 AM check-in, 8:00 AM check-out next day, 2 guests per room."}</p>
        </Card>
        <Card title={"Your enquiry information"}>
          <p>
            {
              "Your name, phone, dates, guest count and selections are used to prepare your request. A copy of your request is kept in this browser. This website does not send it to a database. You still need to send the WhatsApp message."
            }
          </p>
        </Card>
        <Card title={"Other services"}>
          <p>{"Instagram, WhatsApp and Google Maps apply their own privacy terms."}</p>
        </Card>
      </div>
      <EnquiryCTA label="Ask about our policies" />
    </Page>
  );
}
