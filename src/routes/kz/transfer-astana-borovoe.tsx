import { createFileRoute } from "@tanstack/react-router";
import { directionRoute } from "@/lib/direction-route";

export const Route = createFileRoute("/kz/transfer-astana-borovoe")(
  directionRoute("transfer-astana-borovoe", "kz"),
);
