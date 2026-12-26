import { createFileRoute } from "@tanstack/react-router";
import { BookingPage } from "@/components/site/Pages";
import { routeMeta } from "@/lib/seo";
export const Route = createFileRoute("/booking")({
  head: () =>
    routeMeta(
      "Plan & Enquire — Seashore Beach Resort",
      "Plan a cottage or island itinerary, then send an enquiry for the resort to confirm dates and prices.",
      "/booking",
    ),
  component: BookingPage,
});
