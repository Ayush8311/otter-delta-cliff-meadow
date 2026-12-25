import { useEffect, useMemo, useRef, useState } from "react";
import { SampleBar } from "@/components/folio/switcher";
import { publicAsset } from "@/lib/public-asset";

const kinds = ["All", "Books", "Pens", "Paper", "Tape"] as const;
type Kind = (typeof kinds)[number];

type Product = {
  id: string;
  name: string;
  kind: Exclude<Kind, "All">;
  price: number;
  tone: "cobalt" | "tomato" | "leaf" | "sun";
  line: string;
};

const products: Product[] = [
  { id: "field", name: "Kitaab", kind: "Books", price: 650, tone: "cobalt", line: "Blank, lay-flat, 96 pages." },
  { id: "tomato-note", name: "Pocket notes", kind: "Books", price: 480, tone: "tomato", line: "A small book that lies open." },
  { id: "leaf-pen", name: "Ink pen", kind: "Pens", price: 720, tone: "leaf", line: "A smooth gel ink. Refills sit beside it." },
  { id: "sun-pencil", name: "Pencil pair", kind: "Pens", price: 80, tone: "sun", line: "Soft graphite. Sold as a pair." },
  { id: "cobalt-card", name: "Blank cards", kind: "Paper", price: 360, tone: "cobalt", line: "Eight cards, envelopes included." },
  { id: "cream-sheet", name: "Cream sheets", kind: "Paper", price: 280, tone: "sun", line: "Twenty-five sheets, A5, unlined." },
  { id: "washi", name: "Colour tape", kind: "Tape", price: 180, tone: "tomato", line: "One roll. Tears clean." },
  { id: "green-tape", name: "Parcel tape", kind: "Tape", price: 180, tone: "leaf", line: "A wider roll for parcels." },
];

const bars = {
  cobalt: "bg-cobalt",
  tomato: "bg-tomato",
  leaf: "bg-leaf",
  sun: "bg-sun",
} as const;

const tones = {
  cobalt: "bg-cobalt text-shop-paper",
  tomato: "bg-tomato text-shop-paper",
  leaf: "bg-leaf text-shop-paper",
  sun: "bg-sun text-shop-ink",
} as const;

type Bag = Record<string, number>;
const STORAGE_KEY = "dayglow-bag-v1";

function rupee(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

export function ShopPage() {
  const [kind, setKind] = useState<Kind>("All");
  const [bag, setBag] = useState<Bag>({});

  const loaded = useRef(false);

  useEffect(() => {
    document.documentElement.dataset.site = "dayglow";
    return () => {
      delete document.documentElement.dataset.site;
    };
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Bag;
      if (parsed && typeof parsed === "object") setBag(parsed);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    if (!loaded.current) {
      loaded.current = true;
      return;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
  }, [bag]);

  const shown = kind === "All" ? products : products.filter((item) => item.kind === kind);
  const lines = useMemo(
    () =>
      products
        .filter((item) => (bag[item.id] ?? 0) > 0)
        .map((item) => ({ ...item, qty: bag[item.id] ?? 0 })),
    [bag],
  );
  const count = lines.reduce((sum, line) => sum + line.qty, 0);
  const total = lines.reduce((sum, line) => sum + line.qty * line.price, 0);

  function add(id: string) {
    setBag((prev) => ({ ...prev, [id]: Math.min(12, (prev[id] ?? 0) + 1) }));
  }

  function setQty(id: string, qty: number) {
    setBag((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = Math.min(12, qty);
      return next;
    });
  }

  return (
    <div className="dayglow min-h-dvh pb-24">
      <SampleBar current="Rang" />
      <header className="sticky top-0 z-30 border-b-4 border-shop-ink bg-shop-paper">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="font-syne text-2xl font-extrabold tracking-tight text-shop-ink">
            Rang
          </a>
          <nav className="flex items-center gap-2" aria-label="Shop">
            <a className="shop-link" href="#goods">
              Goods
            </a>
            <a className="shop-link" href="#bag">
              Bag
              <span className="ml-2 inline-grid min-w-6 place-items-center bg-shop-ink px-1 text-sm text-shop-paper tabular-nums">
                {count}
              </span>
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl gap-6 px-5 py-12 md:grid-cols-12 md:py-16">
          <div className="flex flex-col justify-end md:col-span-7">
            <p className="font-syne text-sm font-bold tracking-[0.14em] text-cobalt uppercase">White Town · Puducherry</p>
            <h1 className="mt-3 font-syne text-[clamp(3.2rem,7vw,6rem)] leading-[0.9] font-extrabold tracking-[-0.04em] text-shop-ink">
              Paper with a pulse.
            </h1>
            <p className="mt-5 max-w-md text-lg text-shop-ink">
              Notebooks, pens, and tape in four inks. Blank on purpose, so the colour does the talking.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:col-span-5">
            <img
              src={publicAsset("photos/dayglow-stack.jpg")}
              alt="A stack of blank notebooks in blue, red, yellow, and green."
              width={1408}
              height={1408}
              className="aspect-square w-full object-cover"
            />
            <div className="grid gap-3">
              <div className="bg-cobalt min-h-16" />
              <div className="bg-tomato min-h-16" />
              <div className="bg-sun min-h-16" />
              <div className="bg-leaf min-h-16" />
            </div>
          </div>
        </section>

        <section id="goods" className="border-t-4 border-shop-ink px-5 py-12 md:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="font-syne text-4xl font-extrabold text-shop-ink">The counter</h2>
                <div className="flex flex-wrap gap-2" role="toolbar" aria-label="Filter goods">
                  {kinds.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="shop-chip"
                      aria-pressed={kind === item}
                      onClick={() => setKind(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2">
                {shown.map((item) => (
                  <li key={item.id} className="border-2 border-shop-ink bg-shop-paper">
                    <div className={`h-3 ${bars[item.tone]}`} />
                    <div className="flex items-start justify-between gap-3 p-4">
                      <div>
                        <p className="text-xs font-bold tracking-[0.14em] text-shop-ink uppercase">{item.kind}</p>
                        <h3 className="mt-1 font-syne text-2xl font-bold text-shop-ink">{item.name}</h3>
                        <p className="mt-1 text-sm text-shop-ink/80">{item.line}</p>
                      </div>
                      <p className="font-syne text-xl font-bold text-shop-ink tabular-nums">{rupee(item.price)}</p>
                    </div>
                    <div className="flex items-center justify-between gap-3 border-t-2 border-shop-ink px-4 py-3">
                      <p className="text-sm tabular-nums">In bag {bag[item.id] ?? 0}</p>
                      <button type="button" className={`shop-add ${tones[item.tone]}`} onClick={() => add(item.id)}>
                        Add
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <figure className="mt-6 border-2 border-shop-ink">
                <img
                  src={publicAsset("photos/dayglow-desk.jpg")}
                  alt="A flat lay of a blue notebook, a red pen, a yellow pencil, and green tape."
                  width={1600}
                  height={1200}
                  className="aspect-land w-full object-cover"
                />
              </figure>
            </div>

            <aside id="bag" className="lg:col-span-4">
              <div className="border-2 border-shop-ink bg-sun p-5 lg:sticky lg:top-24">
                <h2 className="font-syne text-3xl font-extrabold text-shop-ink">Your bag</h2>
                <p className="mt-1 text-sm text-shop-ink">A sample counter. Nothing is charged.</p>
                {lines.length === 0 ? (
                  <p className="mt-6 text-shop-ink">The bag is empty. Add a notebook or a pen.</p>
                ) : (
                  <ul className="mt-5 space-y-3">
                    {lines.map((line) => (
                      <li key={line.id} className="border-b-2 border-shop-ink pb-3">
                        <div className="flex items-baseline justify-between gap-3">
                          <p className="font-syne font-bold text-shop-ink">{line.name}</p>
                          <p className="tabular-nums">{rupee(line.price * line.qty)}</p>
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          <button type="button" className="shop-step" onClick={() => setQty(line.id, line.qty - 1)} aria-label={`Remove one ${line.name}`}>
                            −
                          </button>
                          <span className="min-w-6 text-center tabular-nums">{line.qty}</span>
                          <button type="button" className="shop-step" onClick={() => setQty(line.id, line.qty + 1)} aria-label={`Add one ${line.name}`}>
                            +
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-5 flex items-baseline justify-between">
                  <p className="font-syne text-xl font-extrabold">Total</p>
                  <p className="font-syne text-3xl font-extrabold tabular-nums">{rupee(total)}</p>
                </div>
                <button
                  type="button"
                  className="shop-add mt-5 w-full bg-shop-ink text-shop-paper"
                  disabled={count === 0}
                  onClick={() => setBag({})}
                >
                  {count === 0 ? "Nothing to clear" : "Clear the bag"}
                </button>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <footer className="border-t-4 border-shop-ink px-5 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <p className="font-syne text-3xl font-extrabold text-shop-ink">Rang</p>
          <p className="text-sm text-shop-ink">8, Mission Street, White Town. A sample shop — the bag stays on this device.</p>
        </div>
      </footer>
    </div>
  );
}
