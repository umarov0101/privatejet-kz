import { createFileRoute } from "@tanstack/react-router";
import { directionRoute } from "@/lib/direction-route";

export const Route = createFileRoute("/transfer-astana-stepnogorsk")(
  directionRoute("transfer-astana-stepnogorsk", "ru"),
);
