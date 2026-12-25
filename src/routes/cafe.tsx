import { createFileRoute } from "@tanstack/react-router";
import { CafePage } from "@/components/linden/cafe";

export const Route = createFileRoute("/cafe")({
  component: CafePage,
  head: () => ({
    meta: [
      { title: "Nilgiri — a quiet cafe" },
      {
        name: "description",
        content: "Nilgiri is a twelve-seat cafe in Indiranagar, Bengaluru. Filter coffee, toast, and a table if you ask.",
      },
    ],
  }),
});
