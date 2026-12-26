import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/site/InfoPage";
import { routeMeta } from "@/lib/seo";

export const Route = createFileRoute("/reviews")({
  head: () =>
    routeMeta(
      "Rated 5.0 on Google | Seashore Beach Resort",
      "Guests mention the beachfront, sea views, clean rooms, food and helpful staff.",
      "/reviews",
    ),
  component: () => (
    <InfoPage
      title="Rated 5.0 on Google"
      points={[
        "Beachfront location and sea views",
        "Clean rooms",
        "Homestyle food",
        "Helpful owner and staff",
        "Water activities",
      ]}
    >
      <a
        className="social-link mt-8 inline-flex"
        href="https://maps.app.goo.gl/HdB8bwcp1EZ7Natc6"
        target="_blank"
        rel="noopener noreferrer"
      >
        Read reviews on Google
      </a>
    </InfoPage>
  ),
});
