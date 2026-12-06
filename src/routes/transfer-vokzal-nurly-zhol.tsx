import { createFileRoute } from "@tanstack/react-router";
import { landingRoute } from "@/lib/landing-route";

export const Route = createFileRoute("/transfer-vokzal-nurly-zhol")(
  landingRoute("transfer-vokzal-nurly-zhol"),
);
