import { createFileRoute } from "@tanstack/react-router";
import { TravelPage } from "@/components/site/Pages";
import { routeMeta } from "@/lib/seo";
export const Route = createFileRoute("/travel")({
  head: () =>
    routeMeta(
      "Agatti Travel Guide | Permit and C-Form Notes",
      "Entry permit, C-Form, airport transfer in package, weather note and WhatsApp quote guidance for Seashore Beach Resort.",
      "/travel",
    ),
  component: TravelPage,
});
