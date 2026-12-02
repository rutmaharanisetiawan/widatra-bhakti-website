import { createFileRoute, redirect } from "@tanstack/react-router";

// Management structure is now integrated directly into the one-page About Us experience (/about#management).
// Keep /management as a clean redirect so legacy links and bookmarks continue to work.
export const Route = createFileRoute("/management")({
  beforeLoad: () => {
    throw redirect({
      to: "/about",
      hash: "management",
    });
  },
});
