import { publicAsset } from "@/lib/public-asset";

export const categories = [
  "All",
  "Portrait",
  "Editorial",
  "Still",
  "Space",
  "Ceremony",
] as const;

export type Category = (typeof categories)[number];
export type WorkCategory = Exclude<Category, "All">;

export type Work = {
  id: string;
  title: string;
  client: string;
  year: string;
  category: WorkCategory;
  src: string;
  alt: string;
  blurb: string;
  frame: string;
  orientation: "tall" | "wide";
  width: number;
  height: number;
};

export const works: Work[] = [
  {
    id: "gel",
    title: "Gel",
    client: "Personal",
    year: "2025",
    category: "Portrait",
    src: publicAsset("photos/north.jpg"),
    alt: "Portrait of a woman with slicked hair, lit by blue and amber gels, wearing a black sweatshirt.",
    blurb: "Blue in the shadow, tungsten on the cheek. One gel, no fill.",
    frame: "01",
    orientation: "tall",
    width: 1200,
    height: 1500,
  },
  {
    id: "wool",
    title: "Wool",
    client: "Personal",
    year: "2025",
    category: "Portrait",
    src: publicAsset("photos/wool.jpg"),
    alt: "Studio portrait of a bearded man in a charcoal knit against a black background.",
    blurb: "A single light, a black sweep, and a knit that holds the shadow.",
    frame: "02",
    orientation: "tall",
    width: 1200,
    height: 1800,
  },
  {
    id: "after",
    title: "After the light",
    client: "Meera & Arjun",
    year: "2024",
    category: "Ceremony",
    src: publicAsset("photos/vows.jpg"),
    alt: "A wedding bouquet of white and rust flowers held between a couple, shot into the sun.",
    blurb: "Metered for the dress and let the rest flare. Nobody was asked to pose.",
    frame: "03",
    orientation: "wide",
    width: 1800,
    height: 1200,
  },
  {
    id: "crimson",
    title: "Crimson",
    client: "House of Meher",
    year: "2025",
    category: "Editorial",
    src: publicAsset("photos/red.jpg"),
    alt: "Full-length fashion photograph of a woman in a long red dress against a pale wall.",
    blurb: "The dress did the work. We only had to keep the wall quiet.",
    frame: "04",
    orientation: "tall",
    width: 1400,
    height: 2100,
  },
  {
    id: "chain",
    title: "Chain, Tuesday",
    client: "Sona Jewels",
    year: "2025",
    category: "Still",
    src: publicAsset("photos/chain.jpg"),
    alt: "Still life of gold necklaces and a round pendant arranged on a warm surface.",
    blurb: "Late window, no strobe. The gold only needed a bounce card.",
    frame: "05",
    orientation: "tall",
    width: 1400,
    height: 2100,
  },
  {
    id: "stair",
    title: "The white stair",
    client: "Private house",
    year: "2024",
    category: "Space",
    src: publicAsset("photos/stair.jpg"),
    alt: "A white sculptural staircase with soft directional light and no people.",
    blurb: "Available light, a stopped-down lens, and nobody on the steps.",
    frame: "06",
    orientation: "tall",
    width: 1400,
    height: 2100,
  },
  {
    id: "leaving",
    title: "Leaving",
    client: "Konkan Records",
    year: "2023",
    category: "Editorial",
    src: publicAsset("photos/away.jpg"),
    alt: "Fashion photograph from behind of a woman in a black blazer, hands in her hair.",
    blurb: "Three frames between turns. This is the one where the hair landed.",
    frame: "07",
    orientation: "tall",
    width: 1400,
    height: 2096,
  },
  {
    id: "linen",
    title: "Linen room",
    client: "The Courtyard, Udaipur",
    year: "2024",
    category: "Space",
    src: publicAsset("photos/room.jpg"),
    alt: "Sunlit dining room with a long oak table, linen chairs, and strong daylight.",
    blurb: "Eleven in the morning. Curtains half drawn. The table doing nothing on purpose.",
    frame: "08",
    orientation: "wide",
    width: 1400,
    height: 738,
  },
];

export const sittings = [
  {
    id: "portrait",
    index: "01",
    name: "Portrait",
    price: "₹18,000",
    time: "1 hour",
    detail: "One light, a contact sheet the same week. For people, not catalogues of expressions.",
  },
  {
    id: "editorial",
    index: "02",
    name: "Editorial",
    price: "₹55,000",
    time: "Half day",
    detail: "Lookbooks and campaigns. We bring the kit. You bring a point of view.",
  },
  {
    id: "still",
    index: "03",
    name: "Still",
    price: "₹28,000",
    time: "Half day",
    detail: "Objects, bottles, jewellery, food. Lit until they feel inevitable.",
  },
  {
    id: "ceremony",
    index: "04",
    name: "Ceremony",
    price: "₹85,000",
    time: "Full day",
    detail: "Two photographers. No lineup on the stairs. We stay for the in-between.",
  },
  {
    id: "space",
    index: "05",
    name: "Space",
    price: "₹32,000",
    time: "Half day",
    detail: "Interiors and architecture. Available light first. Strobe only if the room asks.",
  },
] as const;

export type SittingId = (typeof sittings)[number]["id"];

export const steps = [
  { n: "01", title: "Write", text: "A short note: who, where, and the feeling — not a shot list." },
  { n: "02", title: "Scout", text: "We look at the room before we look at the kit." },
  { n: "03", title: "Shoot", text: "Fewer frames than you expect. We wait when the light is moving." },
  { n: "04", title: "Grade", text: "A contact sheet first, then files. Prints if you want the object." },
];

export const notes = [
  {
    quote: "They waited twenty minutes for a cloud. That is the picture we printed.",
    by: "The Courtyard, Udaipur",
  },
  {
    quote: "The bottle finally looks like it smells.",
    by: "Sona Jewels",
  },
  {
    quote: "No one was asked to smile. Everyone did.",
    by: "Konkan Records",
  },
];

export const daymarks = [
  { time: "08:40", name: "North window", note: "Soft, slightly green. Kind to skin." },
  { time: "11:10", name: "Open shade", note: "The yard, overcast. Flat in a useful way." },
  { time: "15:50", name: "Practicals", note: "Tungsten on. Strobe only as a whisper." },
  { time: "19:20", name: "Blue hour", note: "Sometimes we take the camera into the street." },
];

export const ticker = [
  "Portrait",
  "Still life",
  "Rooms",
  "Ceremony",
  "Editorial",
  "North light",
  "Tungsten after three",
];
