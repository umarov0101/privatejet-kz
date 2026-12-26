import { createFileRoute } from "@tanstack/react-router";
import { landingRoute } from "@/lib/landing-route";

export const Route = createFileRoute("/vnedorozhnik-s-voditelem")(
  landingRoute("vnedorozhnik-s-voditelem"),
);
