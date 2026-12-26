import { createFileRoute } from "@tanstack/react-router";
import { CottagePage } from "@/components/site/Pages";
import { routeMeta } from "@/lib/seo";
export const Route = createFileRoute("/stays/beachfront-ac-cottage")({
  head: () =>
    routeMeta(
      "Deluxe Room — Seashore Beach Resort",
      "Review the resort-supplied cottage description and enquire about availability and current tariffs in Agatti.",
      "/stays/beachfront-ac-cottage",
    ),
  component: CottagePage,
});
