import { createFileRoute, redirect } from "@tanstack/react-router";

// `/for` on its own has no page: send ad traffic to the homepage, query string intact.
export const Route = createFileRoute("/for/")({
  beforeLoad: ({ location }) => {
    throw redirect({ href: `/${location.searchStr}` });
  },
});
