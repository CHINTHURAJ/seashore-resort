import { createFileRoute } from "@tanstack/react-router";
import { GalleryPage } from "@/components/site/Pages";
import { routeMeta } from "@/lib/seo";
export const Route = createFileRoute("/gallery")({
  head: () =>
    routeMeta(
      "Gallery | Seashore Beach Resort Agatti",
      "Real photos of rooms, dining, beachfront and exterior at Seashore Beach Resort, Agatti Island.",
      "/gallery",
    ),
  component: GalleryPage,
});
