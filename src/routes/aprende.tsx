import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/aprende")({
  beforeLoad: () => {
    throw redirect({ to: "/explora", search: { tab: "retos" } });
  },
});