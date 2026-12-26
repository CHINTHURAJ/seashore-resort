import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site/Pages";
import { routeMeta } from "@/lib/seo";
export const Route = createFileRoute("/contact")({
  head: () =>
    routeMeta(
      "Contact Seashore Beach Resort Agatti",
      "Call or WhatsApp +91 83685 40965 for seasonal quote, permit assistance and 3N/4D package enquiry in Agatti Island.",
      "/contact",
    ),
  component: ContactPage,
});
