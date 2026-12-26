import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/site/InfoPage";
import { routeMeta } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    routeMeta(
      "Privacy Policy | Seashore Beach Resort",
      "How enquiry details are used.",
      "/privacy",
    ),
  component: () => (
    <InfoPage
      title="Privacy Policy"
      points={[
        "Enquiry details are used to prepare your WhatsApp message and to arrange your quote, permit assistance and stay.",
        "Submitted requests are stored in an online database; if saving fails, a copy stays in this browser.",
        "You choose whether to press send in WhatsApp.",
        "Privacy questions: beachresortseashore@gmail.com",
      ]}
    ></InfoPage>
  ),
});
