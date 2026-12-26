import { createFileRoute } from "@tanstack/react-router";
import { landingRoute } from "@/lib/landing-route";

export const Route = createFileRoute("/vip-sedan-s-voditelem")(
  landingRoute("vip-sedan-s-voditelem"),
);
