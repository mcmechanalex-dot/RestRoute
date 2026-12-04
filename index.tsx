import { createFileRoute } from "@tanstack/react-router";
import { RestRouteApp } from "@/components/rest-route";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <RestRouteApp />;
}
