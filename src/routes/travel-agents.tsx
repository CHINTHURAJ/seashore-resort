import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/site/InfoPage";
import { BUSINESS } from "@/lib/resort-data";
import { routeMeta } from "@/lib/seo";

const href = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent("B2B Enquiry\nAgency name:\nContact person:\nTravel dates:\nGuests:\nRooms:\nPackage interest:\nWhatsApp number:\nMessage:")}`;

export const Route = createFileRoute("/travel-agents")({
  head: () =>
    routeMeta(
      "Travel Agents | Seashore Beach Resort",
      "B2B enquiry for Agatti stays. Terms are shared privately.",
      "/travel-agents",
    ),
  component: () => (
    <InfoPage
      title="B2B enquiries"
      points={[
        "3 Deluxe Rooms",
        "Meal-included 3N/4D package",
        "Permit assistance",
        "Rates and terms are shared privately after enquiry",
      ]}
    >
      <a
        className="social-link mt-8 inline-flex"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        Send B2B enquiry
      </a>
    </InfoPage>
  ),
});
