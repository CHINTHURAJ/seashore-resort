import { createFileRoute } from "@tanstack/react-router";
import { ExperiencesPage } from "@/components/site/Pages";
import { routeMeta } from "@/lib/seo";
export const Route = createFileRoute("/experiences")({
  head: () =>
    routeMeta(
      "Agatti Experiences | Kalpitty, Kayaking, Snorkelling",
      "Explore Agatti lagoon, Kalpitty Island, turtle watching, glass-bottom boat, kayaking, snorkelling and scuba enquiry.",
      "/experiences",
    ),
  component: ExperiencesPage,
});
