import { createFileRoute } from "@tanstack/react-router";
import { landingRoute } from "@/lib/landing-route";

export const Route = createFileRoute("/arenda-avto-s-voditelem")(
  landingRoute("arenda-avto-s-voditelem"),
);
