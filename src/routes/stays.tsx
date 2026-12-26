import { createFileRoute } from "@tanstack/react-router";
import { StaysPage } from "@/components/site/Pages";
import { routeMeta } from "@/lib/seo";
export const Route = createFileRoute("/stays")({
  head: () =>
    routeMeta(
      "Deluxe Rooms in Agatti | Seashore Beach Resort",
      "3 Deluxe Rooms in Agatti Island, 2 guests per room, 8 AM check-in, meal-included package stay and WhatsApp quote.",
      "/stays",
    ),
  component: StaysPage,
});
