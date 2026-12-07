import { createFileRoute } from "@tanstack/react-router";
import { postRoute } from "@/lib/post-route";

export const Route = createFileRoute("/kz/blog/$slug")(postRoute("kz"));
