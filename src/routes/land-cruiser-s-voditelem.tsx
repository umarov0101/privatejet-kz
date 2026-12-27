import { createFileRoute } from "@tanstack/react-router";
import { landingRoute } from "@/lib/landing-route";

export const Route = createFileRoute("/land-cruiser-s-voditelem")(
  landingRoute("land-cruiser-s-voditelem"),
);
