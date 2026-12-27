import { createFileRoute } from "@tanstack/react-router";
import { landingRoute } from "@/lib/landing-route";

export const Route = createFileRoute("/maybach-s-voditelem")(landingRoute("maybach-s-voditelem"));
