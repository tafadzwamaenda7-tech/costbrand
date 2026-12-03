import { createFileRoute } from "@tanstack/react-router";

import { NotFoundPage } from "@/components/site-shell";
import { siteMeta } from "@/lib/site-meta";

export const Route = createFileRoute("/404")({
  head: () =>
    siteMeta(
      "Page not found",
      "The page you were looking for could not be found. Explore Costbrand's agriculture, horticulture, machinery and international sourcing work.",
      { path: "/404", noindex: true },
    ),
  component: NotFoundPage,
});
