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
        "A copy of your request is kept in this browser. This website does not send it to a database.",
        "You choose whether to press send in WhatsApp.",
        "Privacy questions: beachresortseashore@gmail.com",
      ]}
    ></InfoPage>
  ),
});
