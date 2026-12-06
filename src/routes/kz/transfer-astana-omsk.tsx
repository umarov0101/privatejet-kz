import { createFileRoute } from "@tanstack/react-router";
import { directionRoute } from "@/lib/direction-route";

export const Route = createFileRoute("/kz/transfer-astana-omsk")(
  directionRoute("transfer-astana-omsk", "kz"),
);
