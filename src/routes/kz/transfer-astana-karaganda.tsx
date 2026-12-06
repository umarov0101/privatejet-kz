import { createFileRoute } from "@tanstack/react-router";
import { directionRoute } from "@/lib/direction-route";

export const Route = createFileRoute("/kz/transfer-astana-karaganda")(
  directionRoute("transfer-astana-karaganda", "kz"),
);
