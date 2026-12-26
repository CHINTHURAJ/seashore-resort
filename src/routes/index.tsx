import { Overview, Reviews, Faq } from "@/components/site/HomeSections";
import { InstagramReels } from "@/components/site/InstagramReels";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { Hero } from "@/components/site/Hero";
import { Configurator } from "@/components/site/Configurator";
import { Gallery } from "@/components/site/Gallery";
import { Amenities } from "@/components/site/AmenitiesFooter";
import { enquiryPackages } from "@/lib/enquiry-catalog";
import { useResortPackages } from "@/hooks/use-resort-packages";
import { useResortStore } from "@/lib/resort-store";
import { routeMeta } from "@/lib/seo";

const TITLE = "Seashore Beach Resort Agatti | Premium Beach Homestay in Lakshadweep";
const DESC =
  "Premium beach homestay in Agatti Island with resort-style rooms, home-style meals, 3N/4D island package, permit assistance and WhatsApp enquiry.";
const JSONLD = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Seashore Beach Resort",
  url: "https://seashorebeachresort.in/",
  email: "beachresortseashore@gmail.com",
  image: "https://seashorebeachresort.in/og-seashore.jpg",
  geo: { "@type": "GeoCoordinates", latitude: 10.84669729359148, longitude: 72.18829324238811 },
  slogan: "Steps from the sea, miles from stress.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Airport Road, Agatti Island",
    addressLocality: "Agatti Island",
    addressRegion: "Lakshadweep",
    postalCode: "682553",
    addressCountry: "IN",
  },
  telephone: "+91-83685-40965",
  sameAs: [
    "https://www.instagram.com/seashorebeach_resort/",
    "https://maps.app.goo.gl/HdB8bwcp1EZ7Natc6",
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    ...routeMeta(TITLE, DESC, "/"),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(JSONLD) }],
  }),
  component: Index,
});

function Index() {
  const packages = enquiryPackages(useResortPackages());
  const activeIndex = useResortStore((s) => s.activeIndex);
  useEffect(() => {
    void useResortStore.persist.rehydrate();
  }, []);
  const active = packages[activeIndex] ?? packages[0]!;
  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-alabaster/60">
      <Hero active={active} />
      <main>
        <Overview />
        <Gallery />
        <Reviews />
        <InstagramReels />
        <Faq />
        <div id="enquire">
          <Configurator packages={packages} />
        </div>
        <Amenities />
      </main>
    </div>
  );
}
