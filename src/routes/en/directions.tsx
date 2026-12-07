import { createFileRoute } from "@tanstack/react-router";
import { directionsHubRoute } from "@/lib/direction-route";

export const Route = createFileRoute("/en/directions")(directionsHubRoute("en"));
