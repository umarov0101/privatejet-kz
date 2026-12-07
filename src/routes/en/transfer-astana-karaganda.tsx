import { createFileRoute } from "@tanstack/react-router";
import { directionRoute } from "@/lib/direction-route";

export const Route = createFileRoute("/en/transfer-astana-karaganda")(
  directionRoute("transfer-astana-karaganda", "en"),
);
