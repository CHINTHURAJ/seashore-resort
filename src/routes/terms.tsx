import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/site/InfoPage";
import { routeMeta } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () =>
    routeMeta(
      "Terms and Enquiry Conditions | Seashore Beach Resort",
      "Enquiry conditions for Seashore Beach Resort.",
      "/terms",
    ),
  component: () => (
    <InfoPage
      title="Terms and Enquiry Conditions"
      points={[
        "A website enquiry is not a confirmed booking.",
        "Seasonal Tariff applies. The final quote is confirmed on WhatsApp.",
        "₹2,000 advance to confirm. Full refund note for cancellation more than 7 days before check-in.",
        "Permit fee and scuba are extra. C-Form and entry permit are separate.",
        "Activities depend on weather and sea conditions. Bangaram trips are not promised.",
      ]}
    ></InfoPage>
  ),
});
