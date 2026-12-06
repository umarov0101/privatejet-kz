import { createFileRoute } from "@tanstack/react-router";
import { landingRoute } from "@/lib/landing-route";

export const Route = createFileRoute("/svadebnyy-kortezh")(landingRoute("svadebnyy-kortezh"));
