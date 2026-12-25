import { createFileRoute } from "@tanstack/react-router";
import { FloorApp } from "@/components/floor/FloorApp";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <FloorApp />;
}
