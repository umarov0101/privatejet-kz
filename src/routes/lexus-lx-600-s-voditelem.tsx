import { createFileRoute } from "@tanstack/react-router";
import { landingRoute } from "@/lib/landing-route";

export const Route = createFileRoute("/lexus-lx-600-s-voditelem")(
  landingRoute("lexus-lx-600-s-voditelem"),
);
