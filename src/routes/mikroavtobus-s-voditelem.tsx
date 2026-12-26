import { createFileRoute } from "@tanstack/react-router";
import { landingRoute } from "@/lib/landing-route";

export const Route = createFileRoute("/mikroavtobus-s-voditelem")(
  landingRoute("mikroavtobus-s-voditelem"),
);
