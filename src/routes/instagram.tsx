import { createFileRoute } from "@tanstack/react-router";
import { InstagramReels } from "@/components/site/InstagramReels";
import { routeMeta } from "@/lib/seo";

export const Route = createFileRoute("/instagram")({
  head: () =>
    routeMeta(
      "Seashore on Instagram | Seashore Beach Resort",
      "Reels from Seashore Beach Resort, Agatti.",
      "/instagram",
    ),
  component: () => <InstagramReels />,
});
