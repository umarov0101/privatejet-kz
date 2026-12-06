import { createFileRoute } from "@tanstack/react-router";
import { landingRoute } from "@/lib/landing-route";

export const Route = createFileRoute("/vstrecha-delegaciy")(landingRoute("vstrecha-delegaciy"));
