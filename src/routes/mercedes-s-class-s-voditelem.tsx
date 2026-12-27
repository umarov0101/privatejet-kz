import { createFileRoute } from "@tanstack/react-router";
import { landingRoute } from "@/lib/landing-route";

export const Route = createFileRoute("/mercedes-s-class-s-voditelem")(
  landingRoute("mercedes-s-class-s-voditelem"),
);
