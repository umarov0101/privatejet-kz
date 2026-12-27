import { createFileRoute } from "@tanstack/react-router";
import { landingRoute } from "@/lib/landing-route";

export const Route = createFileRoute("/mercedes-v-class-s-voditelem")(
  landingRoute("mercedes-v-class-s-voditelem"),
);
