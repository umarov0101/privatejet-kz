import { createFileRoute } from "@tanstack/react-router";
import { directionsHubRoute } from "@/lib/direction-route";

export const Route = createFileRoute("/kz/directions")(directionsHubRoute("kz"));
