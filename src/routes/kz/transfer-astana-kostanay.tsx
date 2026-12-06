import { createFileRoute } from "@tanstack/react-router";
import { directionRoute } from "@/lib/direction-route";

export const Route = createFileRoute("/kz/transfer-astana-kostanay")(
  directionRoute("transfer-astana-kostanay", "kz"),
);
