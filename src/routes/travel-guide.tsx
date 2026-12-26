import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/travel-guide")({
  beforeLoad: () => {
    throw redirect({ to: "/travel", statusCode: 301 });
  },
});
