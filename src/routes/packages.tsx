import { createFileRoute } from "@tanstack/react-router";
import { PackagesPage } from "@/components/site/Pages";
import { routeMeta } from "@/lib/seo";
export const Route = createFileRoute("/packages")({
  head: () =>
    routeMeta(
      "3N/4D Agatti Package | Seashore Beach Resort",
      "3 Nights / 4 Days Agatti package with stay, meals, Kalpitty, glass-bottom boat, kayaking, snorkelling and airport transfer in package.",
      "/packages",
    ),
  component: PackagesPage,
});
