import { createFileRoute } from "@tanstack/react-router";
import { ShopPage } from "@/components/dayglow/shop";

export const Route = createFileRoute("/stationery")({
  component: ShopPage,
  head: () => ({
    meta: [
      { title: "Rang — colourful stationery" },
      {
        name: "description",
        content: "Rang is a colourful stationery shop in White Town, Puducherry. Blank books, pens, paper, and tape.",
      },
    ],
  }),
});
