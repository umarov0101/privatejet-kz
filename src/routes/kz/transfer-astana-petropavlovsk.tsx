import { createFileRoute } from "@tanstack/react-router";
import { directionRoute } from "@/lib/direction-route";

export const Route = createFileRoute("/kz/transfer-astana-petropavlovsk")(
  directionRoute("transfer-astana-petropavlovsk", "kz"),
);
