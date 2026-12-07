import { createFileRoute } from "@tanstack/react-router";
import { landingRoute } from "@/lib/landing-route";

export const Route = createFileRoute("/ceny-transfer-astana")(landingRoute("ceny-transfer-astana"));
