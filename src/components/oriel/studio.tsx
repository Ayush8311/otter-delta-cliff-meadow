import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { SampleBar } from "@/components/folio/switcher";
import { publicAsset } from "@/lib/public-asset";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { z } from "zod";
import {
  categories,
  daymarks,
  notes,
  sittings,
  steps,
  ticker,
  works,
  type Category,
  type SittingId,
  type Work,
} from "@/components/oriel/content";

const STORAGE_KEY = "oriel-sitting-v1";

const bookSchema = z.object({
  name: z.string().trim().min(2, "A name, even a short one."),
  email: z.string().trim().email("We need a real email to write back."),
  session: z.enum(["portrait", "editorial", "still", "ceremony", "space"]),
  when: z.string().trim().min(2, "A rough date is enough."),
  note: z.string().trim().max(500, "Keep the note under 500 characters."),
});

type Receipt = {
  ref: string;
  name: string;
  email: string;
  session: SittingId;
  when: string;
  note: string;
};

function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <g className="spin-slow" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M32 8l8 16-8 8-8-8 8-16z" />
        <path d="M32 8l8 16-8 8-8-8 8-16z" transform="rotate(60 32 32)" />
        <path d="M32 8l8 16-8 8-8-8 8-16z" transform="rotate(120 32 32)" />
        <path d="M32 8l8 16-8 8-8-8 8-16z" transform="rotate(180 32 32)" />
        <path d="M32 8l8 16-8 8-8-8 8-16z" transform="rotate(240 32 32)" />
        <path d="M32 8l8 16-8 8-8-8 8-16z" transform="rotate(300 32 32)" />
      </g>
      <circle cx="32" cy="32" r="3.2" fill="currentColor" />
    </svg>
  );
}

function LensCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (fine) setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const el = ref.current;
    if (!el) return;
    document.documentElement.classList.add("has-lens");
    let x = -80;
    let y = -80;
    let cx = -80;
    let cy = -80;
    let raf = 0;
    const draw = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(draw);
    };
    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      const target = event.target;
      const typing =
        target instanceof Element && !!target.closest("input, textarea, select");
      const hot =
        target instanceof Element && !!target.closest("a, button, [role='slider']");
      el.dataset.on = typing ? "0" : "1";
      el.dataset.hot = !typing && hot ? "1" : "0";
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.classList.remove("has-lens");
    };
  }, [ready]);

  if (!ready) return null;
  return <div ref={ref} className="lens" aria-hidden="true" />;
}

function Shutter() {
  const [gone, setGone] = useState(false);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setGone(true);
  }, []);

  if (gone) return null;
  return (
    <div
      className="shutter"
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setGone(true);
      }}
    >
      <Mark className="shutter-mark" />
    </div>
  );
}

function SplitTitle({ text }: { text: string }) {
  return (
    <span aria-label={text}>
      {text.split("").map((glyph, index) => (
        <span
          key={`${glyph}-${index}`}
          className="letter"
          style={{ animationDelay: `${90 + index * 70}ms` }}
          aria-hidden="true"
        >
          {glyph}
        </span>
      ))}
    </span>
  );
}

function useCount(to: number, ms = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      const eased = 1 - (1 - t) ** 3;
      setValue(Math.round(eased * to));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, ms]);
  return value;
}

function FilmRun({ onOpen }: { onOpen: (work: Work) => void }) {
  const stage = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const el = stage.current;
    const tr = track.current;
    if (!el || !tr) return;
    const mobile = window.matchMedia("(max-width: 767px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const pinned = () => !mobile.matches && !reduce.matches;

    const measure = () => {
      if (!pinned()) {
        el.style.height = "";
        tr.style.transform = "";
        return;
      }
      const travel = Math.max(0, tr.scrollWidth - window.innerWidth);
      el.style.height = `${window.innerHeight + travel}px`;
    };

    const update = () => {
      raf = 0;
      if (!pinned()) return;
      const total = el.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total)) : 0;
      const travel = Math.max(0, tr.scrollWidth - window.innerWidth);
      tr.style.transform = `translate3d(${(-p * travel).toFixed(2)}px,0,0)`;
      el.style.setProperty("--fp", p.toFixed(4));
      const next = Math.round(p * (works.length - 1));
      setFrame((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    mobile.addEventListener("change", onResize);
    reduce.addEventListener("change", onResize);
    const onLoad = () => onResize();
    tr.querySelectorAll("img").forEach((img) => img.addEventListener("load", onLoad));

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      mobile.removeEventListener("change", onResize);
      reduce.removeEventListener("change", onResize);
      tr.querySelectorAll("img").forEach((img) => img.removeEventListener("load", onLoad));
    };
  }, []);

  const current = works[frame] ?? works[0];

  return (
    <section ref={stage} id="roll" className="film-stage" aria-label="A roll of recent frames">
      <div className="film-sticky">
        <div className="flex items-end justify-between gap-4 px-5 md:px-10">
          <div>
            <p className="eyebrow">The roll</p>
            <p key={current.id} className="swap mt-2 font-display text-3xl text-ivory md:text-5xl">
              {current.title}
            </p>
          </div>
          <p className="pb-1 text-sm text-muted tabular-nums">
            {current.frame} / {String(works.length).padStart(2, "0")}
          </p>
        </div>
        <div className="film-progress mx-5 md:mx-10" />
        <div className="film-viewport">
          <div className="sprocket" aria-hidden="true" />
          <div ref={track} className="film-track">
            {works.map((work) => (
              <button
                key={work.id}
                type="button"
                className="film-card group"
                onClick={() => onOpen(work)}
                aria-label={`Open ${work.title}, ${work.year}`}
              >
                <img
                  src={work.src}
                  alt=""
                  width={work.width}
                  height={work.height}
                  loading="lazy"
                  className="zoom absolute inset-0 h-full w-full object-cover"
                />
                <span className="scrim pointer-events-none absolute inset-x-0 bottom-0 p-4">
                  <span className="block font-display text-2xl text-ivory">{work.title}</span>
                  <span className="mt-1 block text-sm text-muted">
                    {work.category} · {work.year}
                  </span>
                </span>
              </button>
            ))}
          </div>
          <div className="sprocket" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

function ScrollRail() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      ref.current?.style.setProperty("--p", String(p));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div ref={ref} className="scroll-rail" aria-hidden="true" />;
}

function Ticker() {
  const row = (items: string[]) => (
    <div className="flex items-center">
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="px-5 text-sm tracking-brand text-muted uppercase">{item}</span>
          <span className="inline-block size-1 bg-brass" />
        </span>
      ))}
    </div>
  );
  const hours = daymarks.map((mark) => `${mark.time} ${mark.name}`);
  return (
    <section className="marquee overflow-hidden border-y border-line" aria-label="Disciplines">
      <p className="sr-only">Portraits, still life, rooms, ceremonies, and editorial. North light until mid-afternoon.</p>
      <div className="marquee-track py-4" aria-hidden="true">
        {row(ticker)}
        <div className="marquee-clone">{row(ticker)}</div>
      </div>
      <div className="marquee-track marquee-rev border-t border-line py-4" aria-hidden="true">
        {row(hours)}
        <div className="marquee-clone">{row(hours)}</div>
      </div>
    </section>
  );
}

function Lightbox({
  work,
  onClose,
  onPrev,
  onNext,
}: {
  work: Work;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") onNext();
      if (event.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onNext, onPrev]);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="grid md:grid-cols-5 lb-in">
        <div className="flex items-center justify-center bg-panel md:col-span-3">
          <img
            key={work.id}
            src={work.src}
            alt={work.alt}
            width={work.width}
            height={work.height}
            className="shot"
          />
        </div>
        <div className="flex flex-col gap-4 p-5 md:col-span-2 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <p className="eyebrow">
              {work.frame} / {work.category}
            </p>
            <button type="button" className="btn" onClick={onClose} aria-label="Close photograph">
              <X className="size-4" aria-hidden="true" />
              Close
            </button>
          </div>
          <h2 id={titleId} className="font-display text-4xl text-ivory">
            {work.title}
          </h2>
          <p className="text-muted">
            {work.client} · {work.year}
          </p>
          <p className="text-lg leading-relaxed">{work.blurb}</p>
          <p className="text-sm text-muted">Arrow keys step through the roll. Escape closes.</p>
          <div className="mt-auto flex gap-2 pt-6">
            <button type="button" className="btn" onClick={onPrev}>
              <ChevronLeft className="size-4" aria-hidden="true" />
              Prev
            </button>
            <button type="button" className="btn" onClick={onNext}>
              Next
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

function WorkSection({ onOpen }: { onOpen: (work: Work) => void }) {
  const [filter, setFilter] = useState<Category>("All");
  const [view, setView] = useState<"index" | "sheet">("index");
  const visible = useMemo(
    () => (filter === "All" ? works : works.filter((work) => work.category === filter)),
    [filter],
  );

  return (
    <section id="work" className="px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="unveil mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">The book</p>
            <h2 className="mt-3 font-display text-poster text-ivory">Selected frames</h2>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="How to view the book">
            <button
              type="button"
              role="tab"
              aria-selected={view === "index"}
              className="chip"
              onClick={() => setView("index")}
            >
              Index
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === "sheet"}
              className="chip"
              onClick={() => setView("sheet")}
            >
              Contact sheet
            </button>
          </div>
        </div>

        <div className="mb-8 flex gap-1 overflow-x-auto" role="toolbar" aria-label="Filter the book">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className="chip shrink-0"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {view === "index" ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {visible.map((work) => (
              <article key={work.id} className={work.orientation === "wide" ? "sm:col-span-2" : ""}>
                <button
                  type="button"
                  onClick={() => onOpen(work)}
                  className="group relative block w-full overflow-hidden bg-panel text-left"
                  aria-label={`Open ${work.title}, ${work.year}`}
                >
                  <div className={`relative ${work.orientation === "wide" ? "aspect-land" : "aspect-portrait"}`}>
                    <img
                      src={work.src}
                      alt={work.alt}
                      width={work.width}
                      height={work.height}
                      loading="lazy"
                      className="zoom absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="scrim pointer-events-none absolute inset-x-0 bottom-0 p-4 pt-16 md:p-6">
                    <p className="font-display text-3xl text-ivory">{work.title}</p>
                    <p className="mt-1 text-sm text-muted">
                      {work.category} · {work.client} · {work.year}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-1 sm:grid-cols-4">
            {visible.map((work) => (
              <button
                key={work.id}
                type="button"
                onClick={() => onOpen(work)}
                className="group relative aspect-portrait overflow-hidden bg-panel"
                aria-label={`Open frame ${work.frame}, ${work.title}`}
              >
                <img
                  src={work.src}
                  alt=""
                  width={work.width}
                  height={work.height}
                  loading="lazy"
                  className="zoom absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute top-1.5 left-1.5 bg-ink/80 px-1 text-xs text-ivory tabular-nums">
                  {work.frame}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Sittings({ onRequest }: { onRequest: (id: SittingId) => void }) {
  return (
    <section id="sittings" className="border-t border-line px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">Rate card</p>
        <h2 className="mt-3 max-w-2xl font-display text-poster text-ivory">
          Sittings, priced like a day in the room.
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          Travel outside Mumbai is added plainly. Prints are optional, never bundled to make a number
          look larger.
        </p>
        <div className="mt-10 border-b border-line">
          {sittings.map((sitting, index) => (
            <article
              key={sitting.id}
              className="unveil flex flex-col gap-4 border-t border-line py-6 transition-colors duration-200 hover:bg-panel md:flex-row md:items-center md:gap-8 md:px-3"
              style={{ "--d": `${index * 70}ms` } as CSSProperties}
            >
              <p className="font-display text-3xl text-brass tabular-nums md:w-16">{sitting.index}</p>
              <div className="flex-1">
                <h3 className="font-display text-3xl text-ivory">
                  {sitting.name}
                  <span className="ml-3 font-sans text-sm tracking-brand text-muted uppercase">
                    {sitting.time}
                  </span>
                </h3>
                <p className="mt-2 max-w-xl text-muted">{sitting.detail}</p>
              </div>
              <div className="flex items-center justify-between gap-4 md:flex-col md:items-end">
                <p className="text-lg text-ivory tabular-nums">from {sitting.price}</p>
                <button type="button" className="btn" onClick={() => onRequest(sitting.id)}>
                  Request
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.n}
              className="unveil border-t border-line pt-4"
              style={{ "--d": `${index * 80}ms` } as CSSProperties}
            >
              <p className="text-sm text-brass tabular-nums">{step.n}</p>
              <h3 className="mt-2 font-display text-2xl text-ivory">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function LightTable() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [exposure, setExposure] = useState(112);
  const [tungsten, setTungsten] = useState(28);
  const [contrast, setContrast] = useState(108);
  const [wipe, setWipe] = useState(58);
  const grade = `brightness(${exposure / 100}) contrast(${contrast / 100}) sepia(${tungsten / 220}) saturate(${1 + tungsten / 380})`;
  const work = works.find((item) => item.id === "after");
  if (!work) return null;

  const setFromX = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setWipe(Math.min(100, Math.max(0, next)));
  };

  return (
    <section id="grade" className="border-t border-line px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:items-center">
        <div className="unveil lg:col-span-5">
          <p className="eyebrow">The light table</p>
          <h2 className="mt-3 font-display text-poster text-ivory">Grade a frame.</h2>
          <p className="mt-4 text-muted">
            This is “After the light,” as it left the camera and as we might print it. Drag the
            divide, or move exposure, tungsten, and contrast. Nothing is saved — it is a table, not a
            file.
          </p>
          <div className="mt-8 grid gap-5">
            <label className="block">
              <span className="mb-1 flex justify-between text-sm">
                <span className="tracking-brand text-muted uppercase">Exposure</span>
                <span className="tabular-nums text-ivory">
                  {exposure >= 100 ? "+" : ""}
                  {((exposure - 100) / 100).toFixed(2)}
                </span>
              </span>
              <input
                className="dial"
                type="range"
                min={70}
                max={140}
                value={exposure}
                aria-valuetext={`${((exposure - 100) / 100).toFixed(2)} stops`}
                onChange={(event) => setExposure(Number(event.target.value))}
              />
            </label>
            <label className="block">
              <span className="mb-1 flex justify-between text-sm">
                <span className="tracking-brand text-muted uppercase">Tungsten</span>
                <span className="tabular-nums text-ivory">{tungsten}</span>
              </span>
              <input
                className="dial"
                type="range"
                min={0}
                max={100}
                value={tungsten}
                onChange={(event) => setTungsten(Number(event.target.value))}
              />
            </label>
            <label className="block">
              <span className="mb-1 flex justify-between text-sm">
                <span className="tracking-brand text-muted uppercase">Contrast</span>
                <span className="tabular-nums text-ivory">{(contrast / 100).toFixed(2)}</span>
              </span>
              <input
                className="dial"
                type="range"
                min={80}
                max={140}
                value={contrast}
                onChange={(event) => setContrast(Number(event.target.value))}
              />
            </label>
            <label className="block">
              <span className="mb-1 flex justify-between text-sm">
                <span className="tracking-brand text-muted uppercase">Compare</span>
                <span className="tabular-nums text-ivory">{Math.round(wipe)}</span>
              </span>
              <input
                className="dial"
                type="range"
                min={0}
                max={100}
                value={wipe}
                aria-label="Reveal the grade"
                onChange={(event) => setWipe(Number(event.target.value))}
              />
            </label>
          </div>
          <button
            type="button"
            className="btn mt-6"
            onClick={() => {
              setExposure(100);
              setTungsten(0);
              setContrast(100);
            }}
          >
            Reset grade
          </button>
        </div>

        <div className="lg:col-span-7">
          <div
            ref={frameRef}
            className="relative overflow-hidden bg-panel"
            onPointerDown={(event) => {
              if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              setFromX(event.clientX);
            }}
            onPointerMove={(event) => {
              if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
              setFromX(event.clientX);
            }}
          >
            <img
              src={work.src}
              alt=""
              width={work.width}
              height={work.height}
              className="aspect-land w-full object-cover"
              style={{ filter: grade }}
            />
            <img
              src={work.src}
              alt={work.alt}
              width={work.width}
              height={work.height}
              className="absolute inset-0 aspect-land h-full w-full object-cover"
              style={{ clipPath: `inset(0 ${100 - wipe}% 0 0)` }}
            />
            <div className="wipe-line" style={{ left: `${wipe}%` }}>
              <span aria-hidden="true">||</span>
            </div>
            <p className="absolute top-3 left-3 bg-ink/75 px-2 py-1 text-xs tracking-brand text-ivory uppercase">
              Original
            </p>
            <p className="absolute top-3 right-3 bg-ink/75 px-2 py-1 text-xs tracking-brand text-ivory uppercase">
              Grade
            </p>
          </div>
          <p className="mt-3 flex justify-between text-sm text-muted tabular-nums">
            <span>CHHAYA / {work.frame}</span>
            <span>{work.title}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

function House() {
  return (
    <section id="studio" className="border-t border-line px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <div className="unveil">
          <p className="eyebrow">The house</p>
          <h2 className="mt-3 font-display text-poster text-ivory">
            A printworks with the lights still warm.
          </h2>
          <p className="mt-5 text-lg text-ivory/90">
            Chhaya is a former printworks off Ropewalk Lane, Kala Ghoda. The north windows work until
            mid-afternoon. After that we switch to tungsten, and the room gets warmer than the street.
          </p>
          <p className="mt-4 text-muted">
            Ananya Deshmukh opened the studio in 2009. Kabir Menon joined in 2016 and mostly photographs
            objects and rooms. Between them: two cameras, a long table, and a rule about not rushing
            the light.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-4">
            {daymarks.map((mark) => (
              <div key={mark.time} className="border-t border-line pt-3">
                <dt className="text-sm text-brass tabular-nums">{mark.time}</dt>
                <dd className="mt-1 font-display text-xl text-ivory">{mark.name}</dd>
                <dd className="mt-1 text-sm text-muted">{mark.note}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="bg-panel p-3">
          <div className="relative overflow-hidden">
            <img
              src={publicAsset("photos/hands.jpg")}
              alt="A photographer's hands holding a black camera, photographed from above in warm light."
              width={1400}
              height={933}
              loading="lazy"
              className="ken aspect-land w-full object-cover"
            />
          </div>
          <figcaption className="flex justify-between px-1 pt-3 text-xs tracking-brand text-muted uppercase">
            <span>House camera</span>
            <span>Bay window</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Book({
  session,
  setSession,
  resetToken,
}: {
  session: SittingId;
  setSession: (id: SittingId) => void;
  resetToken: number;
}) {
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof z.infer<typeof bookSchema>, string>>>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [when, setWhen] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = bookSchema
        .extend({ ref: z.string() })
        .safeParse(JSON.parse(raw));
      if (parsed.success) setReceipt(parsed.data);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    if (resetToken > 0) setReceipt(null);
  }, [resetToken]);

  const sitting = sittings.find((item) => item.id === session) ?? sittings[0];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = bookSchema.safeParse({ name, email, session, when, note });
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
    const nextReceipt: Receipt = {
      ref: `CH-${Math.floor(1000 + Math.random() * 9000)}`,
      ...parsed.data,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextReceipt));
    setReceipt(nextReceipt);
    setErrors({});
  }

  return (
    <section id="book" className="border-t border-line px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">Book</p>
          <h2 className="mt-3 font-display text-poster text-ivory">Hold a sitting.</h2>
          <p className="mt-4 text-muted">
            Tell us the rough shape of the day. We answer within two working days — Tuesdays through
            Saturdays, from the studio.
          </p>
          <p className="mt-6 text-sm text-muted">
            Kala Ghoda, Mumbai
            <br />
            Tue–Sat, 10 am–6 pm
            <br />
            <a className="text-ivory underline decoration-line underline-offset-4" href="mailto:bookings@chhaya.studio">
              bookings@chhaya.studio
            </a>
          </p>
        </div>
        <div className="paper p-6 md:p-10 lg:col-span-8">
          {receipt ? (
            <div role="status" className="flex min-h-80 flex-col justify-between gap-8">
              <div>
                <p className="eyebrow">Sitting requested</p>
                <p className="mt-4 font-display text-5xl text-ink tabular-nums">{receipt.ref}</p>
                <p className="mt-4 text-lg text-ink">
                  {sittings.find((item) => item.id === receipt.session)?.name} · {receipt.when}
                </p>
                <p className="mt-2 text-ink-soft">
                  We’ll write to {receipt.email}
                  {receipt.name ? `, ${receipt.name}` : ""}. Keep the reference if you write back.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-solid self-start"
                onClick={() => {
                  localStorage.removeItem(STORAGE_KEY);
                  setReceipt(null);
                }}
              >
                Plan another
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <p className="eyebrow">Request · {sitting.name}</p>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <label className="field">
                  <span>Name</span>
                  <input
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    aria-invalid={errors.name ? true : undefined}
                  />
                  {errors.name ? <em className="text-sm text-brass-deep not-italic">{errors.name}</em> : null}
                </label>
                <label className="field">
                  <span>Email</span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    aria-invalid={errors.email ? true : undefined}
                  />
                  {errors.email ? (
                    <em className="text-sm text-brass-deep not-italic">{errors.email}</em>
                  ) : null}
                </label>
                <label className="field">
                  <span>Sitting</span>
                  <select
                    name="session"
                    value={session}
                    onChange={(event) => setSession(event.target.value as SittingId)}
                  >
                    {sittings.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} — from {item.price}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>When</span>
                  <input
                    name="when"
                    placeholder="A Thursday in March"
                    value={when}
                    onChange={(event) => setWhen(event.target.value)}
                    aria-invalid={errors.when ? true : undefined}
                  />
                  {errors.when ? <em className="text-sm text-brass-deep not-italic">{errors.when}</em> : null}
                </label>
                <label className="field md:col-span-2">
                  <span>Note</span>
                  <textarea
                    name="note"
                    placeholder="Who is in the frame, and what should it feel like?"
                    value={note}
                    maxLength={500}
                    onChange={(event) => setNote(event.target.value)}
                  />
                  {errors.note ? <em className="text-sm text-brass-deep not-italic">{errors.note}</em> : null}
                </label>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button type="submit" className="btn btn-solid">
                  Send the request
                </button>
                <p className="text-sm text-ink-soft">Stays on this device. We don’t take a deposit here.</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function StudioPage() {
  const [menu, setMenu] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [session, setSession] = useState<SittingId>("portrait");
  const [resetToken, setResetToken] = useState(0);
  const [clock, setClock] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [slide, setSlide] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const frames = useCount(36);
  const activeIndex = works.findIndex((work) => work.id === activeId);
  const active = activeIndex >= 0 ? works[activeIndex] : null;
  const printing = works[slide] ?? works[0];

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const root = document.documentElement;
    root.classList.add("js");
    const nodes = [...document.querySelectorAll(".unveil")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );
    for (const node of nodes) {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) node.classList.add("is-in");
      else io.observe(node);
    }
    return () => {
      root.classList.remove("js");
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setSlide((n) => (n + 1) % works.length), 3200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).format(new Date());
    setClock(format());
    const id = window.setInterval(() => setClock(format()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  useEffect(() => {
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  function requestSitting(id: SittingId) {
    setSession(id);
    setResetToken((token) => token + 1);
    setMenu(false);
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
  }

  function step(dir: 1 | -1) {
    if (activeIndex < 0) return;
    const next = (activeIndex + dir + works.length) % works.length;
    setActiveId(works[next].id);
  }

  const links = [
    ["roll", "Roll"],
    ["work", "Work"],
    ["sittings", "Sittings"],
    ["grade", "Grade"],
    ["book", "Book"],
  ] as const;

  return (
    <div className="relative pb-24">
      <SampleBar current="Chhaya" />
      <a className="skip" href="#work">
        Skip to the book
      </a>
      <ScrollRail />
      <LensCursor />
      <Shutter />
      <div className="grain" aria-hidden="true" />

      <header
        className={`site-bar fixed inset-x-0 top-0 z-40 border-b ${
          scrolled || menu ? "border-line bg-ink/85 backdrop-blur-md" : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-10">
          <a href="#top" className="flex items-center gap-2 text-ivory">
            <Mark className="size-8 text-brass" />
            <span className="font-display text-2xl tracking-tight">Chhaya</span>
          </a>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Studio">
            {links.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="chip">
                {label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="btn lg:hidden"
            aria-expanded={menu}
            aria-controls="mobile-nav"
            onClick={() => setMenu((open) => !open)}
          >
            {menu ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {menu ? (
        <nav
          id="mobile-nav"
          className="nav-sheet fixed inset-x-0 top-16 bottom-0 z-30 flex flex-col justify-center gap-2 bg-ink px-6"
          aria-label="Studio"
        >
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="font-display text-poster text-ivory"
              onClick={() => setMenu(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      ) : null}

      <main id="top">
        <section
          ref={heroRef}
          className="hero"
          onPointerMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty(
              "--mx",
              ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3),
            );
            event.currentTarget.style.setProperty(
              "--my",
              ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3),
            );
          }}
        >
          <div className="hero-bg hero-shift" aria-hidden="true">
            <img src={publicAsset("photos/room.jpg")} alt="" width={1400} height={738} className="ken" />
          </div>
          <div className="hero-veil" aria-hidden="true" />
          <div className="mx-auto grid w-full max-w-6xl items-end gap-8 md:grid-cols-12 md:items-center">
            <div className="hero-copy md:col-span-7">
              <p className="eyebrow rise">Studio · Est. 2009 · Kala Ghoda</p>
              <h1 className="mt-4 font-display text-mega text-ivory italic" aria-label="Chhaya">
                <SplitTitle text="Chhaya" />
              </h1>
              <div className="rule-draw mt-5 h-px w-24 bg-brass" />
              <p className="rise d2 mt-5 max-w-md text-lg text-ivory">
                Photographs for people who notice the light. Portraits, still life, rooms, and
                ceremonies — made slowly in a former printworks.
              </p>
              <div className="rise d3 mt-8 flex flex-wrap gap-3">
                <a className="btn btn-solid" href="#roll">
                  Run the roll
                </a>
                <a className="btn" href="#book">
                  Book a sitting
                </a>
              </div>
              <p className="rise d4 mt-8 text-sm tracking-brand text-muted uppercase tabular-nums">
                Mumbai {clock ?? "——:——"} · Roll {String(frames).padStart(2, "0")}
              </p>
              <p className="mt-2 text-sm text-muted">
                Now printing
                <span key={printing.id} className="swap ml-2 text-ivory">
                  {printing.title}
                </span>
              </p>
            </div>
            <div className="hero-frame md:col-span-5">
              <div className="relative">
                <figure className="bg-panel p-2 md:p-3">
                  <div className="iris relative overflow-hidden">
                    <img
                      src={publicAsset("photos/studio.jpg")}
                      alt="A working photography studio: a large octabox over a black backdrop, with a sitter in a pale coat."
                      width={1400}
                      height={1120}
                      fetchPriority="high"
                      className="ken hero-shot"
                    />
                  </div>
                  <figcaption className="flex justify-between px-1 pt-2 text-xs tracking-brand text-muted uppercase tabular-nums">
                    <span>Chhaya / 00</span>
                    <span>House grade</span>
                  </figcaption>
                </figure>
                <div className="float-a pointer-events-none absolute -bottom-8 -left-10 hidden w-28 lg:block">
                  <div className="float-bob border border-line bg-panel p-1">
                    <img
                      src={publicAsset("photos/wool.jpg")}
                      alt=""
                      width={1200}
                      height={1800}
                      className="aspect-portrait w-full object-cover"
                    />
                  </div>
                </div>
                <div className="float-b pointer-events-none absolute -top-10 -right-8 hidden w-24 lg:block">
                  <div className="float-bob-late border border-line bg-panel p-1">
                    <img
                      src={publicAsset("photos/red.jpg")}
                      alt=""
                      width={1400}
                      height={2100}
                      className="aspect-portrait w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-cue">
            <span className="cue" aria-hidden="true" />
            <span className="text-xs tracking-brand text-muted uppercase">Scroll the roll</span>
          </div>
        </section>

        <Ticker />
        <FilmRun onOpen={(work) => setActiveId(work.id)} />
        <WorkSection onOpen={(work) => setActiveId(work.id)} />
        <Sittings onRequest={requestSitting} />
        <LightTable />

        <section className="border-t border-line px-5 py-14 md:px-10" aria-label="Notes from clients">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
            {notes.map((note, index) => (
              <blockquote
                key={note.by}
                className="unveil border-t border-line pt-4"
                style={{ "--d": `${index * 90}ms` } as CSSProperties}
              >
                <p className="font-display text-2xl text-ivory">“{note.quote}”</p>
                <footer className="mt-4 text-sm tracking-brand text-muted uppercase">{note.by}</footer>
              </blockquote>
            ))}
          </div>
        </section>

        <House />
        <Book session={session} setSession={setSession} resetToken={resetToken} />
      </main>

      <footer className="border-t border-line px-5 py-12 md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-poster text-ivory italic">Chhaya</p>
            <p className="mt-2 text-sm text-muted">
              Cinematic photography. Kala Ghoda, Mumbai.
              <br />
              Frames on this page are reference studies, shown with thanks to their makers.
            </p>
          </div>
          <a className="btn" href="#top">
            Back to the top
          </a>
        </div>
      </footer>

      {active ? (
        <Lightbox
          work={active}
          onClose={() => setActiveId(null)}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      ) : null}
    </div>
  );
}
