import { createFileRoute } from "@tanstack/react-router";
import { landingRoute } from "@/lib/landing-route";

export const Route = createFileRoute("/arenda-hyundai-staria")(
  landingRoute("arenda-hyundai-staria"),
);
