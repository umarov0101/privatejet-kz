import { createFileRoute } from "@tanstack/react-router";
import { directionRoute } from "@/lib/direction-route";

export const Route = createFileRoute("/transfer-astana-shchuchinsk")(
  directionRoute("transfer-astana-shchuchinsk", "ru"),
);
