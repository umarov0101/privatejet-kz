import { createFileRoute } from "@tanstack/react-router";
import { postRoute } from "@/lib/post-route";

export const Route = createFileRoute("/blog/$slug")(postRoute("ru"));
