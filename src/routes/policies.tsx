import { createFileRoute } from "@tanstack/react-router";
import { PoliciesPage } from "@/components/site/Pages";
import { routeMeta } from "@/lib/seo";
export const Route = createFileRoute("/policies")({
  head: () =>
    routeMeta(
      "Policies & Enquiry Privacy — Seashore Beach Resort",
      "Review enquiry privacy information and questions for the resort about current booking policies.",
      "/policies",
    ),
  component: PoliciesPage,
});
