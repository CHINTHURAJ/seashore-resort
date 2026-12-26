import { createFileRoute, Link } from "@tanstack/react-router";
import { ReviewsBody } from "@/components/site/HomeSections";
import { routeMeta } from "@/lib/seo";

export const Route = createFileRoute("/reviews")({
  head: () =>
    routeMeta(
      "Guest Reviews | Seashore Beach Resort Agatti",
      "Rated 5.0 on Google. Guests mention beachfront location, sea views, clean rooms, homestyle food and helpful staff.",
      "/reviews",
    ),
  component: ReviewsPage,
});

function ReviewsPage() {
  return (
    <main className="ocean-bg page-enter px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[1200px]">
        <p className="eyebrow text-lagoon-deep">Guest reviews</p>
        <h1 className="mt-4 mb-10 font-display display-tight text-[clamp(2.5rem,6vw,5rem)]">
          Guests rate it{" "}
          <span className="font-script text-lagoon-deep tracking-normal normal-case">
            five stars.
          </span>
        </h1>
        <ReviewsBody />
        <Link
          to="/booking"
          className="lift mt-10 inline-flex min-h-12 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground"
        >
          Request Quote
        </Link>
      </div>
    </main>
  );
}
