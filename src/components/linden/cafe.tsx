import { useEffect, useState, type FormEvent } from "react";
import { z } from "zod";
import { SampleBar } from "@/components/folio/switcher";
import { publicAsset } from "@/lib/public-asset";

const groups = ["All", "Coffee", "Kitchen", "Tea"] as const;
type Group = (typeof groups)[number];

const menu = [
  { id: "filter", group: "Coffee", name: "Filter coffee", price: "₹140", note: "Decoction in a tumbler. Hot milk on the side if you want it." },
  { id: "black", group: "Coffee", name: "Black coffee", price: "₹180", note: "One pot. Today, a washed lot from Chikmagalur." },
  { id: "milk", group: "Coffee", name: "Milk coffee", price: "₹240", note: "Oat or dairy. We steam it quietly." },
  { id: "toast", group: "Kitchen", name: "Podi toast", price: "₹260", note: "Sourdough, thick, still warm, a little gunpowder." },
  { id: "egg", group: "Kitchen", name: "Egg and greens", price: "₹420", note: "One plate. Served until the bread runs out." },
  { id: "cake", group: "Kitchen", name: "Jaggery cake", price: "₹240", note: "Orange, a little salt, baked this morning." },
  { id: "nilgiri", group: "Tea", name: "Nilgiri tea", price: "₹160", note: "A small pot. Refilled if you stay." },
  { id: "chamomile", group: "Tea", name: "Chamomile", price: "₹160", note: "Loose, not a bag." },
] as const;

const hours = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday – Friday", time: "8 am – 4 pm" },
  { day: "Saturday", time: "9 am – 4 pm" },
  { day: "Sunday", time: "9 am – 2 pm" },
];

const bookSchema = z.object({
  name: z.string().trim().min(2, "A name, please."),
  email: z.string().trim().email("We need a real email."),
  when: z.string().trim().min(2, "A day or a time is enough."),
  seats: z.enum(["1", "2", "3", "4"]),
  note: z.string().trim().max(280, "Keep the note short."),
});

type Hold = z.infer<typeof bookSchema> & { ref: string };
const STORAGE_KEY = "linden-table-v1";

export function CafePage() {
  const [group, setGroup] = useState<Group>("All");
  const [hold, setHold] = useState<Hold | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof z.infer<typeof bookSchema>, string>>>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [when, setWhen] = useState("");
  const [seats, setSeats] = useState<"1" | "2" | "3" | "4">("2");
  const [note, setNote] = useState("");

  useEffect(() => {
    document.documentElement.dataset.site = "linden";
    return () => {
      delete document.documentElement.dataset.site;
    };
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = bookSchema.extend({ ref: z.string() }).safeParse(JSON.parse(raw));
      if (parsed.success) setHold(parsed.data);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const shown = group === "All" ? menu : menu.filter((item) => item.group === group);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = bookSchema.safeParse({ name, email, when, seats, note });
    if (!parsed.success) {
      const next: typeof errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !next[key as keyof typeof next]) {
          next[key as keyof typeof next] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    const nextHold: Hold = { ...parsed.data, ref: `NL-${Math.floor(1000 + Math.random() * 9000)}` };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHold));
    setHold(nextHold);
    setErrors({});
  }

  return (
    <div className="linden min-h-dvh pb-24">
      <SampleBar current="Nilgiri" />
      <header className="sticky top-0 z-30 border-b border-mist bg-linen/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
          <a href="#top" className="font-news text-2xl text-soot">
            Nilgiri
          </a>
          <nav className="flex items-center gap-1" aria-label="Cafe">
            <a className="linden-link" href="#menu">
              Menu
            </a>
            <a className="linden-link" href="#visit">
              Visit
            </a>
            <a className="linden-solid" href="#reserve">
              Reserve
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-5xl items-end gap-10 px-5 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-6">
            <p className="text-sm tracking-[0.16em] text-moss uppercase">Indiranagar · Bengaluru</p>
            <h1 className="mt-4 font-news text-[clamp(3.4rem,8vw,6.2rem)] leading-[0.92] font-normal tracking-[-0.03em] text-soot">
              Slow mornings.
            </h1>
            <p className="mt-6 max-w-sm text-lg text-soot">
              Twelve seats, one brew at a time, and a kitchen that stops when the bread is gone.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="linden-solid" href="#menu">
                See the menu
              </a>
              <a className="linden-link" href="#reserve">
                Hold a table
              </a>
            </div>
          </div>
          <figure className="md:col-span-6">
            <img
              src={publicAsset("photos/linden-room.jpg")}
              alt="A pale oak cafe table with one ceramic cup of coffee and a linen curtain in soft daylight."
              width={1728}
              height={1152}
              className="aspect-land w-full object-cover"
            />
            <figcaption className="mt-3 flex justify-between text-sm text-stone">
              <span>The front room</span>
              <span>North light</span>
            </figcaption>
          </figure>
        </section>

        <section id="menu" className="border-t border-mist px-5 py-16 md:py-24">
          <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="text-sm tracking-[0.16em] text-moss uppercase">Menu</p>
              <h2 className="mt-3 font-news text-4xl text-soot md:text-5xl">What we serve.</h2>
              <p className="mt-4 text-stone">Prices include the quiet. Nothing is bundled.</p>
              <div className="mt-6 flex flex-wrap gap-2" role="toolbar" aria-label="Filter the menu">
                {groups.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="linden-chip"
                    aria-pressed={group === item}
                    onClick={() => setGroup(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <img
                src={publicAsset("photos/linden-cup.jpg")}
                alt="An espresso cup and a croissant on a pale stone counter, seen from above."
                width={1408}
                height={1408}
                className="mt-8 hidden aspect-square w-full object-cover md:block"
              />
            </div>
            <ul className="md:col-span-8">
              {shown.map((item) => (
                <li key={item.id} className="grid grid-cols-[1fr_auto] gap-x-6 border-t border-mist py-5">
                  <div>
                    <p className="font-news text-2xl text-soot">{item.name}</p>
                    <p className="mt-1 text-sm text-stone">{item.note}</p>
                  </div>
                  <p className="font-news text-2xl text-soot tabular-nums">{item.price}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="visit" className="border-t border-mist px-5 py-16 md:py-24">
          <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
            <div>
              <p className="text-sm tracking-[0.16em] text-moss uppercase">Visit</p>
              <h2 className="mt-3 font-news text-4xl text-soot md:text-5xl">18, 12th Main.</h2>
              <p className="mt-4 max-w-md text-lg text-soot">
                A former watch shop in Indiranagar, windows left tall. No laptops before noon.
              </p>
              <p className="mt-6 text-stone">
                hello@nilgiri.cafe
                <br />
                A short walk from 100 Feet Road.
              </p>
            </div>
            <dl className="border-t border-mist">
              {hours.map((row) => (
                <div key={row.day} className="flex items-baseline justify-between gap-4 border-b border-mist py-4">
                  <dt className="text-soot">{row.day}</dt>
                  <dd className="text-stone tabular-nums">{row.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="reserve" className="border-t border-mist px-5 py-16 md:py-24">
          <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="text-sm tracking-[0.16em] text-moss uppercase">Reserve</p>
              <h2 className="mt-3 font-news text-4xl text-soot md:text-5xl">Hold a table.</h2>
              <p className="mt-4 text-stone">We keep a few seats back. The rest stay for people who walk in.</p>
            </div>
            <div className="border border-mist bg-linen p-6 md:col-span-8 md:p-10">
              {hold ? (
                <div role="status">
                  <p className="text-sm tracking-[0.16em] text-moss uppercase">Table held</p>
                  <p className="mt-4 font-news text-5xl text-soot tabular-nums">{hold.ref}</p>
                  <p className="mt-4 text-lg text-soot">
                    {hold.seats} {hold.seats === "1" ? "seat" : "seats"} · {hold.when}
                  </p>
                  <p className="mt-2 text-stone">We’ll write to {hold.email}.</p>
                  <button
                    type="button"
                    className="linden-solid mt-8"
                    onClick={() => {
                      localStorage.removeItem(STORAGE_KEY);
                      setHold(null);
                    }}
                  >
                    Change the plan
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <div className="grid gap-5 md:grid-cols-2">
                    <label className="linden-field">
                      <span>Name</span>
                      <input name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
                      {errors.name ? <em>{errors.name}</em> : null}
                    </label>
                    <label className="linden-field">
                      <span>Email</span>
                      <input
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                      {errors.email ? <em>{errors.email}</em> : null}
                    </label>
                    <label className="linden-field">
                      <span>When</span>
                      <input
                        name="when"
                        placeholder="Saturday, just after ten"
                        value={when}
                        onChange={(e) => setWhen(e.target.value)}
                      />
                      {errors.when ? <em>{errors.when}</em> : null}
                    </label>
                    <label className="linden-field">
                      <span>Seats</span>
                      <select name="seats" value={seats} onChange={(e) => setSeats(e.target.value as typeof seats)}>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                      </select>
                    </label>
                    <label className="linden-field md:col-span-2">
                      <span>Note</span>
                      <textarea
                        name="note"
                        maxLength={280}
                        placeholder="A window, if one is free."
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                      />
                      {errors.note ? <em>{errors.note}</em> : null}
                    </label>
                  </div>
                  <button type="submit" className="linden-solid mt-8">
                    Request the table
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-mist px-5 py-10">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <p className="font-news text-3xl text-soot">Nilgiri</p>
          <p className="text-sm text-stone">A sample cafe site. Nothing here takes a payment.</p>
        </div>
      </footer>
    </div>
  );
}
