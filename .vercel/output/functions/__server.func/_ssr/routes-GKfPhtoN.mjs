import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as ArrowUpRight, i as ChevronLeft, r as ChevronRight, t as X } from "../_libs/lucide-react.mjs";
import { a as string, i as object, t as _enum } from "../_libs/zod.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-GKfPhtoN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var categories = [
	"All",
	"Portrait",
	"Editorial",
	"Still",
	"Space",
	"Ceremony"
];
var works = [
	{
		id: "gel",
		title: "Gel",
		client: "Personal",
		year: "2025",
		category: "Portrait",
		src: "/photos/north.jpg",
		alt: "Portrait of a woman with slicked hair, lit by blue and amber gels, wearing a black sweatshirt.",
		blurb: "Blue in the shadow, tungsten on the cheek. One gel, no fill.",
		frame: "01",
		orientation: "tall",
		width: 1200,
		height: 1500
	},
	{
		id: "wool",
		title: "Wool",
		client: "Personal",
		year: "2025",
		category: "Portrait",
		src: "/photos/wool.jpg",
		alt: "Studio portrait of a bearded man in a charcoal knit against a black background.",
		blurb: "A single light, a black sweep, and a knit that holds the shadow.",
		frame: "02",
		orientation: "tall",
		width: 1200,
		height: 1800
	},
	{
		id: "after",
		title: "After the light",
		client: "Mara & Ellis",
		year: "2024",
		category: "Ceremony",
		src: "/photos/vows.jpg",
		alt: "A wedding bouquet of white and rust flowers held between a couple, shot into the sun.",
		blurb: "Metered for the dress and let the rest flare. Nobody was asked to pose.",
		frame: "03",
		orientation: "wide",
		width: 1800,
		height: 1200
	},
	{
		id: "crimson",
		title: "Crimson",
		client: "Atelier Solène",
		year: "2025",
		category: "Editorial",
		src: "/photos/red.jpg",
		alt: "Full-length fashion photograph of a woman in a long red dress against a pale wall.",
		blurb: "The dress did the work. We only had to keep the wall quiet.",
		frame: "04",
		orientation: "tall",
		width: 1400,
		height: 2100
	},
	{
		id: "chain",
		title: "Chain, Tuesday",
		client: "Vesper & Co.",
		year: "2025",
		category: "Still",
		src: "/photos/chain.jpg",
		alt: "Still life of gold necklaces and a round pendant arranged on a warm surface.",
		blurb: "Late window, no strobe. The gold only needed a bounce card.",
		frame: "05",
		orientation: "tall",
		width: 1400,
		height: 2100
	},
	{
		id: "stair",
		title: "The white stair",
		client: "Private house",
		year: "2024",
		category: "Space",
		src: "/photos/stair.jpg",
		alt: "A white sculptural staircase with soft directional light and no people.",
		blurb: "Available light, a stopped-down lens, and nobody on the steps.",
		frame: "06",
		orientation: "tall",
		width: 1400,
		height: 2100
	},
	{
		id: "leaving",
		title: "Leaving",
		client: "North Sea Records",
		year: "2023",
		category: "Editorial",
		src: "/photos/away.jpg",
		alt: "Fashion photograph from behind of a woman in a black blazer, hands in her hair.",
		blurb: "Three frames between turns. This is the one where the hair landed.",
		frame: "07",
		orientation: "tall",
		width: 1400,
		height: 2096
	},
	{
		id: "linen",
		title: "Linen room",
		client: "The Marble Hotel",
		year: "2024",
		category: "Space",
		src: "/photos/room.jpg",
		alt: "Sunlit dining room with a long oak table, linen chairs, and strong daylight.",
		blurb: "Eleven in the morning. Curtains half drawn. The table doing nothing on purpose.",
		frame: "08",
		orientation: "wide",
		width: 1400,
		height: 738
	}
];
var sittings = [
	{
		id: "portrait",
		index: "01",
		name: "Portrait",
		price: "£680",
		time: "1 hour",
		detail: "One light, a contact sheet the same week. For people, not catalogues of expressions."
	},
	{
		id: "editorial",
		index: "02",
		name: "Editorial",
		price: "£1,900",
		time: "Half day",
		detail: "Lookbooks and campaigns. We bring the kit. You bring a point of view."
	},
	{
		id: "still",
		index: "03",
		name: "Still",
		price: "£940",
		time: "Half day",
		detail: "Objects, bottles, jewellery, food. Lit until they feel inevitable."
	},
	{
		id: "ceremony",
		index: "04",
		name: "Ceremony",
		price: "£2,600",
		time: "Full day",
		detail: "Two photographers. No lineup on the stairs. We stay for the in-between."
	},
	{
		id: "space",
		index: "05",
		name: "Space",
		price: "£1,150",
		time: "Half day",
		detail: "Interiors and architecture. Available light first. Strobe only if the room asks."
	}
];
var steps = [
	{
		n: "01",
		title: "Write",
		text: "A short note: who, where, and the feeling — not a shot list."
	},
	{
		n: "02",
		title: "Scout",
		text: "We look at the room before we look at the kit."
	},
	{
		n: "03",
		title: "Shoot",
		text: "Fewer frames than you expect. We wait when the light is moving."
	},
	{
		n: "04",
		title: "Grade",
		text: "A contact sheet first, then files. Prints if you want the object."
	}
];
var notes = [
	{
		quote: "They waited twenty minutes for a cloud. That is the picture we printed.",
		by: "The Marble Hotel"
	},
	{
		quote: "The bottle finally looks like it smells.",
		by: "Vesper & Co."
	},
	{
		quote: "No one was asked to smile. Everyone did.",
		by: "North Sea Records"
	}
];
var daymarks = [
	{
		time: "08:40",
		name: "North window",
		note: "Soft, slightly green. Kind to skin."
	},
	{
		time: "11:10",
		name: "Open shade",
		note: "The yard, overcast. Flat in a useful way."
	},
	{
		time: "15:50",
		name: "Practicals",
		note: "Tungsten on. Strobe only as a whisper."
	},
	{
		time: "19:20",
		name: "Blue hour",
		note: "Sometimes we take the camera into the street."
	}
];
var ticker = [
	"Portrait",
	"Still life",
	"Rooms",
	"Ceremony",
	"Editorial",
	"North light",
	"Tungsten after three"
];
var STORAGE_KEY = "oriel-sitting-v1";
var bookSchema = object({
	name: string().trim().min(2, "A name, even a short one."),
	email: string().trim().email("We need a real email to write back."),
	session: _enum([
		"portrait",
		"editorial",
		"still",
		"ceremony",
		"space"
	]),
	when: string().trim().min(2, "A rough date is enough."),
	note: string().trim().max(500, "Keep the note under 500 characters.")
});
function Mark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 64 64",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "32",
				cy: "32",
				r: "28",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				className: "spin-slow",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M32 8l8 16-8 8-8-8 8-16z" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M32 8l8 16-8 8-8-8 8-16z",
						transform: "rotate(60 32 32)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M32 8l8 16-8 8-8-8 8-16z",
						transform: "rotate(120 32 32)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M32 8l8 16-8 8-8-8 8-16z",
						transform: "rotate(180 32 32)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M32 8l8 16-8 8-8-8 8-16z",
						transform: "rotate(240 32 32)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M32 8l8 16-8 8-8-8 8-16z",
						transform: "rotate(300 32 32)"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "32",
				cy: "32",
				r: "3.2",
				fill: "currentColor"
			})
		]
	});
}
function LensCursor() {
	const ref = (0, import_react.useRef)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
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
			cx += (x - cx) * .22;
			cy += (y - cy) * .22;
			el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
			raf = requestAnimationFrame(draw);
		};
		const onMove = (event) => {
			x = event.clientX;
			y = event.clientY;
			const target = event.target;
			const typing = target instanceof Element && !!target.closest("input, textarea, select");
			const hot = target instanceof Element && !!target.closest("a, button, [role='slider']");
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: "lens",
		"aria-hidden": "true"
	});
}
function Shutter() {
	const [gone, setGone] = (0, import_react.useState)(false);
	(0, import_react.useLayoutEffect)(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setGone(true);
	}, []);
	if (gone) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "shutter",
		"aria-hidden": "true",
		onAnimationEnd: (event) => {
			if (event.target === event.currentTarget) setGone(true);
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "shutter-mark" })
	});
}
function SplitTitle({ text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-label": text,
		children: text.split("").map((glyph, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "letter",
			style: { animationDelay: `${90 + index * 70}ms` },
			"aria-hidden": "true",
			children: glyph
		}, `${glyph}-${index}`))
	});
}
function useCount(to, ms = 1200) {
	const [value, setValue] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setValue(to);
			return;
		}
		const start = performance.now();
		let raf = 0;
		const tick = (now) => {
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
function FilmRun({ onOpen }) {
	const stage = (0, import_react.useRef)(null);
	const track = (0, import_react.useRef)(null);
	const [frame, setFrame] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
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
			setFrame((prev) => prev === next ? prev : next);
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		ref: stage,
		id: "roll",
		className: "film-stage",
		"aria-label": "A roll of recent frames",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "film-sticky",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between gap-4 px-5 md:px-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "The roll"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "swap mt-2 font-display text-3xl text-ivory md:text-5xl",
						children: current.title
					}, current.id)] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "pb-1 text-sm text-muted tabular-nums",
						children: [
							current.frame,
							" / ",
							String(works.length).padStart(2, "0")
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "film-progress mx-5 md:mx-10" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "film-viewport",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sprocket",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							ref: track,
							className: "film-track",
							children: works.map((work) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "film-card group",
								onClick: () => onOpen(work),
								"aria-label": `Open ${work.title}, ${work.year}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: work.src,
									alt: "",
									width: work.width,
									height: work.height,
									loading: "lazy",
									className: "zoom absolute inset-0 h-full w-full object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "scrim pointer-events-none absolute inset-x-0 bottom-0 p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-display text-2xl text-ivory",
										children: work.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "mt-1 block text-sm text-muted",
										children: [
											work.category,
											" · ",
											work.year
										]
									})]
								})]
							}, work.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sprocket",
							"aria-hidden": "true"
						})
					]
				})
			]
		})
	});
}
function ScrollRail() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const onScroll = () => {
			const max = document.documentElement.scrollHeight - window.innerHeight;
			const p = max > 0 ? window.scrollY / max : 0;
			ref.current?.style.setProperty("--p", String(p));
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: "scroll-rail",
		"aria-hidden": "true"
	});
}
function Ticker() {
	const row = (items) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex items-center",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "px-5 text-sm tracking-brand text-muted uppercase",
				children: item
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block size-1 bg-brass" })]
		}, item))
	});
	const hours = daymarks.map((mark) => `${mark.time} ${mark.name}`);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "marquee overflow-hidden border-y border-line",
		"aria-label": "Disciplines",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "sr-only",
				children: "Portraits, still life, rooms, ceremonies, and editorial. North light until mid-afternoon."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "marquee-track py-4",
				"aria-hidden": "true",
				children: [row(ticker), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "marquee-clone",
					children: row(ticker)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "marquee-track marquee-rev border-t border-line py-4",
				"aria-hidden": "true",
				children: [row(hours), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "marquee-clone",
					children: row(hours)
				})]
			})
		]
	});
}
function Lightbox({ work, onClose, onPrev, onNext }) {
	const ref = (0, import_react.useRef)(null);
	const titleId = (0, import_react.useId)();
	(0, import_react.useEffect)(() => {
		const dialog = ref.current;
		if (!dialog) return;
		if (!dialog.open) dialog.showModal();
		return () => {
			if (dialog.open) dialog.close();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if (event.key === "ArrowRight") onNext();
			if (event.key === "ArrowLeft") onPrev();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [onNext, onPrev]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dialog", {
		ref,
		className: "lightbox",
		"aria-labelledby": titleId,
		onCancel: (event) => {
			event.preventDefault();
			onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid md:grid-cols-5 lb-in",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center justify-center bg-panel md:col-span-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: work.src,
					alt: work.alt,
					width: work.width,
					height: work.height,
					className: "shot"
				}, work.id)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 p-5 md:col-span-2 md:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "eyebrow",
							children: [
								work.frame,
								" / ",
								work.category
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "btn",
							onClick: onClose,
							"aria-label": "Close photograph",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
								className: "size-4",
								"aria-hidden": "true"
							}), "Close"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: titleId,
						className: "font-display text-4xl text-ivory",
						children: work.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-muted",
						children: [
							work.client,
							" · ",
							work.year
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg leading-relaxed",
						children: work.blurb
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Arrow keys step through the roll. Escape closes."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-auto flex gap-2 pt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "btn",
							onClick: onPrev,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
								className: "size-4",
								"aria-hidden": "true"
							}), "Prev"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "btn",
							onClick: onNext,
							children: ["Next", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
								className: "size-4",
								"aria-hidden": "true"
							})]
						})]
					})
				]
			})]
		})
	});
}
function WorkSection({ onOpen }) {
	const [filter, setFilter] = (0, import_react.useState)("All");
	const [view, setView] = (0, import_react.useState)("index");
	const visible = (0, import_react.useMemo)(() => filter === "All" ? works : works.filter((work) => work.category === filter), [filter]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "work",
		className: "px-5 py-16 md:px-10 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "unveil mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "The book"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-poster text-ivory",
						children: "Selected frames"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						role: "tablist",
						"aria-label": "How to view the book",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": view === "index",
							className: "chip",
							onClick: () => setView("index"),
							children: "Index"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": view === "sheet",
							className: "chip",
							onClick: () => setView("sheet"),
							children: "Contact sheet"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-8 flex gap-1 overflow-x-auto",
					role: "toolbar",
					"aria-label": "Filter the book",
					children: categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "chip shrink-0",
						"aria-pressed": filter === category,
						onClick: () => setFilter(category),
						children: category
					}, category))
				}),
				view === "index" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
					children: visible.map((work) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
						className: work.orientation === "wide" ? "sm:col-span-2" : "",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onOpen(work),
							className: "group relative block w-full overflow-hidden bg-panel text-left",
							"aria-label": `Open ${work.title}, ${work.year}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `relative ${work.orientation === "wide" ? "aspect-land" : "aspect-portrait"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: work.src,
									alt: work.alt,
									width: work.width,
									height: work.height,
									loading: "lazy",
									className: "zoom absolute inset-0 h-full w-full object-cover"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "scrim pointer-events-none absolute inset-x-0 bottom-0 p-4 pt-16 md:p-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-3xl text-ivory",
									children: work.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-sm text-muted",
									children: [
										work.category,
										" · ",
										work.client,
										" · ",
										work.year
									]
								})]
							})]
						})
					}, work.id))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-3 gap-1 sm:grid-cols-4",
					children: visible.map((work) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onOpen(work),
						className: "group relative aspect-portrait overflow-hidden bg-panel",
						"aria-label": `Open frame ${work.frame}, ${work.title}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: work.src,
							alt: "",
							width: work.width,
							height: work.height,
							loading: "lazy",
							className: "zoom absolute inset-0 h-full w-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute top-1.5 left-1.5 bg-ink/80 px-1 text-xs text-ivory tabular-nums",
							children: work.frame
						})]
					}, work.id))
				})
			]
		})
	});
}
function Sittings({ onRequest }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "sittings",
		className: "border-t border-line px-5 py-16 md:px-10 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Rate card"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 max-w-2xl font-display text-poster text-ivory",
					children: "Sittings, priced like a day in the room."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-muted",
					children: "Travel outside London is added plainly. Prints are optional, never bundled to make a number look larger."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 border-b border-line",
					children: sittings.map((sitting, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "unveil flex flex-col gap-4 border-t border-line py-6 transition-colors duration-200 hover:bg-panel md:flex-row md:items-center md:gap-8 md:px-3",
						style: { "--d": `${index * 70}ms` },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-3xl text-brass tabular-nums md:w-16",
								children: sitting.index
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "font-display text-3xl text-ivory",
									children: [sitting.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ml-3 font-sans text-sm tracking-brand text-muted uppercase",
										children: sitting.time
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 max-w-xl text-muted",
									children: sitting.detail
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-4 md:flex-col md:items-end",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-lg text-ivory tabular-nums",
									children: ["from ", sitting.price]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "btn",
									onClick: () => onRequest(sitting.id),
									children: ["Request", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
										className: "size-4",
										"aria-hidden": "true"
									})]
								})]
							})
						]
					}, sitting.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
					children: steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "unveil border-t border-line pt-4",
						style: { "--d": `${index * 80}ms` },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-brass tabular-nums",
								children: step.n
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 font-display text-2xl text-ivory",
								children: step.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: step.text
							})
						]
					}, step.n))
				})
			]
		})
	});
}
function LightTable() {
	const frameRef = (0, import_react.useRef)(null);
	const [exposure, setExposure] = (0, import_react.useState)(112);
	const [tungsten, setTungsten] = (0, import_react.useState)(28);
	const [contrast, setContrast] = (0, import_react.useState)(108);
	const [wipe, setWipe] = (0, import_react.useState)(58);
	const grade = `brightness(${exposure / 100}) contrast(${contrast / 100}) sepia(${tungsten / 220}) saturate(${1 + tungsten / 380})`;
	const work = works.find((item) => item.id === "after");
	if (!work) return null;
	const setFromX = (clientX) => {
		const el = frameRef.current;
		if (!el) return;
		const rect = el.getBoundingClientRect();
		const next = (clientX - rect.left) / rect.width * 100;
		setWipe(Math.min(100, Math.max(0, next)));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "grade",
		className: "border-t border-line px-5 py-16 md:px-10 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "unveil lg:col-span-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "The light table"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-poster text-ivory",
						children: "Grade a frame."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-muted",
						children: "This is “After the light,” as it left the camera and as we might print it. Drag the divide, or move exposure, tungsten, and contrast. Nothing is saved — it is a table, not a file."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 grid gap-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mb-1 flex justify-between text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tracking-brand text-muted uppercase",
										children: "Exposure"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-nums text-ivory",
										children: [exposure >= 100 ? "+" : "", ((exposure - 100) / 100).toFixed(2)]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "dial",
									type: "range",
									min: 70,
									max: 140,
									value: exposure,
									"aria-valuetext": `${((exposure - 100) / 100).toFixed(2)} stops`,
									onChange: (event) => setExposure(Number(event.target.value))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mb-1 flex justify-between text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tracking-brand text-muted uppercase",
										children: "Tungsten"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-nums text-ivory",
										children: tungsten
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "dial",
									type: "range",
									min: 0,
									max: 100,
									value: tungsten,
									onChange: (event) => setTungsten(Number(event.target.value))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mb-1 flex justify-between text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tracking-brand text-muted uppercase",
										children: "Contrast"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-nums text-ivory",
										children: (contrast / 100).toFixed(2)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "dial",
									type: "range",
									min: 80,
									max: 140,
									value: contrast,
									onChange: (event) => setContrast(Number(event.target.value))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mb-1 flex justify-between text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tracking-brand text-muted uppercase",
										children: "Compare"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-nums text-ivory",
										children: Math.round(wipe)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "dial",
									type: "range",
									min: 0,
									max: 100,
									value: wipe,
									"aria-label": "Reveal the grade",
									onChange: (event) => setWipe(Number(event.target.value))
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "btn mt-6",
						onClick: () => {
							setExposure(100);
							setTungsten(0);
							setContrast(100);
						},
						children: "Reset grade"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:col-span-7",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: frameRef,
					className: "relative overflow-hidden bg-panel",
					onPointerDown: (event) => {
						if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
						event.currentTarget.setPointerCapture(event.pointerId);
						setFromX(event.clientX);
					},
					onPointerMove: (event) => {
						if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
						setFromX(event.clientX);
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: work.src,
							alt: "",
							width: work.width,
							height: work.height,
							className: "aspect-land w-full object-cover",
							style: { filter: grade }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: work.src,
							alt: work.alt,
							width: work.width,
							height: work.height,
							className: "absolute inset-0 aspect-land h-full w-full object-cover",
							style: { clipPath: `inset(0 ${100 - wipe}% 0 0)` }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "wipe-line",
							style: { left: `${wipe}%` },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "||"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "absolute top-3 left-3 bg-ink/75 px-2 py-1 text-xs tracking-brand text-ivory uppercase",
							children: "Original"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "absolute top-3 right-3 bg-ink/75 px-2 py-1 text-xs tracking-brand text-ivory uppercase",
							children: "Grade"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 flex justify-between text-sm text-muted tabular-nums",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["ORIEL / ", work.frame] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: work.title })]
				})]
			})]
		})
	});
}
function House() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "studio",
		className: "border-t border-line px-5 py-16 md:px-10 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "unveil",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "The house"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-poster text-ivory",
						children: "A printworks with the lights still warm."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-lg text-ivory/90",
						children: "Oriel is a former printworks off St John Street, Clerkenwell. The north windows work until mid-afternoon. After that we switch to tungsten, and the room gets warmer than the street."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-muted",
						children: "Ida Voss opened the studio in 2009. Matteo Keene joined in 2016 and mostly photographs objects and rooms. Between them: two cameras, a long table, and a rule about not rushing the light."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "mt-8 grid grid-cols-2 gap-4",
						children: daymarks.map((mark) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-line pt-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-sm text-brass tabular-nums",
									children: mark.time
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 font-display text-xl text-ivory",
									children: mark.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 text-sm text-muted",
									children: mark.note
								})
							]
						}, mark.time))
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
				className: "bg-panel p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/photos/hands.jpg",
						alt: "A photographer's hands holding a black camera, photographed from above in warm light.",
						width: 1400,
						height: 933,
						loading: "lazy",
						className: "ken aspect-land w-full object-cover"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
					className: "flex justify-between px-1 pt-3 text-xs tracking-brand text-muted uppercase",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "House camera" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Bay window" })]
				})]
			})]
		})
	});
}
function Book({ session, setSession, resetToken }) {
	const [receipt, setReceipt] = (0, import_react.useState)(null);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [when, setWhen] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (!raw) return;
			const parsed = bookSchema.extend({ ref: string() }).safeParse(JSON.parse(raw));
			if (parsed.success) setReceipt(parsed.data);
		} catch {
			localStorage.removeItem(STORAGE_KEY);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		if (resetToken > 0) setReceipt(null);
	}, [resetToken]);
	const sitting = sittings.find((item) => item.id === session) ?? sittings[0];
	function submit(event) {
		event.preventDefault();
		const parsed = bookSchema.safeParse({
			name,
			email,
			session,
			when,
			note
		});
		if (!parsed.success) {
			const next = {};
			for (const issue of parsed.error.issues) {
				const key = issue.path[0];
				if (typeof key === "string" && !next[key]) next[key] = issue.message;
			}
			setErrors(next);
			return;
		}
		const nextReceipt = {
			ref: `OR-${Math.floor(1e3 + Math.random() * 9e3)}`,
			...parsed.data
		};
		localStorage.setItem(STORAGE_KEY, JSON.stringify(nextReceipt));
		setReceipt(nextReceipt);
		setErrors({});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "book",
		className: "border-t border-line px-5 py-16 md:px-10 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-8 lg:grid-cols-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:col-span-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Book"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-poster text-ivory",
						children: "Hold a sitting."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-muted",
						children: "Tell us the rough shape of the day. We answer within two working days — Tuesdays through Saturdays, from the studio."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-6 text-sm text-muted",
						children: [
							"Clerkenwell, London",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Tue–Sat, 10:00–18:00",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "text-ivory underline decoration-line underline-offset-4",
								href: "mailto:bookings@oriel.studio",
								children: "bookings@oriel.studio"
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "paper p-6 md:p-10 lg:col-span-8",
				children: receipt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "status",
					className: "flex min-h-80 flex-col justify-between gap-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "Sitting requested"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 font-display text-5xl text-ink tabular-nums",
							children: receipt.ref
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-lg text-ink",
							children: [
								sittings.find((item) => item.id === receipt.session)?.name,
								" · ",
								receipt.when
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-ink-soft",
							children: [
								"We’ll write to ",
								receipt.email,
								receipt.name ? `, ${receipt.name}` : "",
								". Keep the reference if you write back."
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "btn btn-solid self-start",
						onClick: () => {
							localStorage.removeItem(STORAGE_KEY);
							setReceipt(null);
						},
						children: "Plan another"
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					noValidate: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "eyebrow",
							children: ["Request · ", sitting.name]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 grid gap-5 md:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "field",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Name" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											name: "name",
											autoComplete: "name",
											value: name,
											onChange: (event) => setName(event.target.value),
											"aria-invalid": errors.name ? true : void 0
										}),
										errors.name ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
											className: "text-sm text-brass-deep not-italic",
											children: errors.name
										}) : null
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "field",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Email" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											name: "email",
											type: "email",
											autoComplete: "email",
											value: email,
											onChange: (event) => setEmail(event.target.value),
											"aria-invalid": errors.email ? true : void 0
										}),
										errors.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
											className: "text-sm text-brass-deep not-italic",
											children: errors.email
										}) : null
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "field",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sitting" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										name: "session",
										value: session,
										onChange: (event) => setSession(event.target.value),
										children: sittings.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: item.id,
											children: [
												item.name,
												" — from ",
												item.price
											]
										}, item.id))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "field",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "When" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											name: "when",
											placeholder: "A Thursday in March",
											value: when,
											onChange: (event) => setWhen(event.target.value),
											"aria-invalid": errors.when ? true : void 0
										}),
										errors.when ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
											className: "text-sm text-brass-deep not-italic",
											children: errors.when
										}) : null
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "field md:col-span-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Note" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											name: "note",
											placeholder: "Who is in the frame, and what should it feel like?",
											value: note,
											maxLength: 500,
											onChange: (event) => setNote(event.target.value)
										}),
										errors.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
											className: "text-sm text-brass-deep not-italic",
											children: errors.note
										}) : null
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "btn btn-solid",
								children: "Send the request"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-ink-soft",
								children: "Stays on this device. We don’t take a deposit here."
							})]
						})
					]
				})
			})]
		})
	});
}
function StudioPage() {
	const [menu, setMenu] = (0, import_react.useState)(false);
	const [activeId, setActiveId] = (0, import_react.useState)(null);
	const [session, setSession] = (0, import_react.useState)("portrait");
	const [resetToken, setResetToken] = (0, import_react.useState)(0);
	const [clock, setClock] = (0, import_react.useState)(null);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [slide, setSlide] = (0, import_react.useState)(0);
	const heroRef = (0, import_react.useRef)(null);
	const frames = useCount(36);
	const activeIndex = works.findIndex((work) => work.id === activeId);
	const active = activeIndex >= 0 ? works[activeIndex] : null;
	const printing = works[slide] ?? works[0];
	(0, import_react.useLayoutEffect)(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const root = document.documentElement;
		root.classList.add("js");
		const nodes = [...document.querySelectorAll(".unveil")];
		const io = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				entry.target.classList.add("is-in");
				io.unobserve(entry.target);
			}
		}, {
			threshold: .16,
			rootMargin: "0px 0px -8% 0px"
		});
		for (const node of nodes) {
			const rect = node.getBoundingClientRect();
			if (rect.top < window.innerHeight * .92 && rect.bottom > 0) node.classList.add("is-in");
			else io.observe(node);
		}
		return () => {
			root.classList.remove("js");
			io.disconnect();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 12);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const id = window.setInterval(() => setSlide((n) => (n + 1) % works.length), 3200);
		return () => window.clearInterval(id);
	}, []);
	(0, import_react.useEffect)(() => {
		const format = () => new Intl.DateTimeFormat("en-GB", {
			timeZone: "Europe/London",
			hour: "2-digit",
			minute: "2-digit",
			hourCycle: "h23"
		}).format(/* @__PURE__ */ new Date());
		setClock(format());
		const id = window.setInterval(() => setClock(format()), 3e4);
		return () => window.clearInterval(id);
	}, []);
	(0, import_react.useEffect)(() => {
		document.body.style.overflow = menu ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [menu]);
	(0, import_react.useEffect)(() => {
		if (!menu) return;
		const onKey = (event) => {
			if (event.key === "Escape") setMenu(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [menu]);
	function requestSitting(id) {
		setSession(id);
		setResetToken((token) => token + 1);
		setMenu(false);
		document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
	}
	function step(dir) {
		if (activeIndex < 0) return;
		const next = (activeIndex + dir + works.length) % works.length;
		setActiveId(works[next].id);
	}
	const links = [
		["roll", "Roll"],
		["work", "Work"],
		["sittings", "Sittings"],
		["grade", "Grade"],
		["book", "Book"]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "skip",
				href: "#work",
				children: "Skip to the book"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollRail, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LensCursor, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shutter, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grain",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: `site-bar fixed inset-x-0 top-0 z-40 border-b ${scrolled || menu ? "border-line bg-ink/85 backdrop-blur-md" : "border-transparent bg-transparent"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#top",
							className: "flex items-center gap-2 text-ivory",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-8 text-brass" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-2xl tracking-tight",
								children: "Oriel"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "hidden items-center gap-1 lg:flex",
							"aria-label": "Studio",
							children: links.map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `#${id}`,
								className: "chip",
								children: label
							}, id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn lg:hidden",
							"aria-expanded": menu,
							"aria-controls": "mobile-nav",
							onClick: () => setMenu((open) => !open),
							children: menu ? "Close" : "Menu"
						})
					]
				})
			}),
			menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				id: "mobile-nav",
				className: "nav-sheet fixed inset-x-0 top-16 bottom-0 z-30 flex flex-col justify-center gap-2 bg-ink px-6",
				"aria-label": "Studio",
				children: links.map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: `#${id}`,
					className: "font-display text-poster text-ivory",
					onClick: () => setMenu(false),
					children: label
				}, id))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "top",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						ref: heroRef,
						className: "hero",
						onPointerMove: (event) => {
							const rect = event.currentTarget.getBoundingClientRect();
							event.currentTarget.style.setProperty("--mx", ((event.clientX - rect.left) / rect.width - .5).toFixed(3));
							event.currentTarget.style.setProperty("--my", ((event.clientY - rect.top) / rect.height - .5).toFixed(3));
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "hero-bg hero-shift",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/photos/room.jpg",
									alt: "",
									width: 1400,
									height: 738,
									className: "ken"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "hero-veil",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mx-auto grid w-full max-w-6xl items-end gap-8 md:grid-cols-12 md:items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "hero-copy md:col-span-7",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "eyebrow rise",
											children: "Studio · Est. 2009 · Clerkenwell"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
											className: "mt-4 font-display text-mega text-ivory italic",
											"aria-label": "Oriel",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitTitle, { text: "Oriel" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rule-draw mt-5 h-px w-24 bg-brass" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "rise d2 mt-5 max-w-md text-lg text-ivory",
											children: "Photographs for people who notice the light. Portraits, still life, rooms, and ceremonies — made slowly in a former printworks."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rise d3 mt-8 flex flex-wrap gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												className: "btn btn-solid",
												href: "#roll",
												children: "Run the roll"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												className: "btn",
												href: "#book",
												children: "Book a sitting"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "rise d4 mt-8 text-sm tracking-brand text-muted uppercase tabular-nums",
											children: [
												"London ",
												clock ?? "——:——",
												" · Roll ",
												String(frames).padStart(2, "0")
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-2 text-sm text-muted",
											children: ["Now printing", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "swap ml-2 text-ivory",
												children: printing.title
											}, printing.id)]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "hero-frame md:col-span-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
												className: "bg-panel p-2 md:p-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "iris relative overflow-hidden",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: "/photos/studio.jpg",
														alt: "A working photography studio: a large octabox over a black backdrop, with a sitter in a pale coat.",
														width: 1400,
														height: 1120,
														fetchPriority: "high",
														className: "ken hero-shot"
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
													className: "flex justify-between px-1 pt-2 text-xs tracking-brand text-muted uppercase tabular-nums",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Oriel / 00" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "House grade" })]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "float-a pointer-events-none absolute -bottom-8 -left-10 hidden w-28 lg:block",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "float-bob border border-line bg-panel p-1",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: "/photos/wool.jpg",
														alt: "",
														width: 1200,
														height: 1800,
														className: "aspect-portrait w-full object-cover"
													})
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "float-b pointer-events-none absolute -top-10 -right-8 hidden w-24 lg:block",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "float-bob-late border border-line bg-panel p-1",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: "/photos/red.jpg",
														alt: "",
														width: 1400,
														height: 2100,
														className: "aspect-portrait w-full object-cover"
													})
												})
											})
										]
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hero-cue",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "cue",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs tracking-brand text-muted uppercase",
									children: "Scroll the roll"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticker, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilmRun, { onOpen: (work) => setActiveId(work.id) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkSection, { onOpen: (work) => setActiveId(work.id) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sittings, { onRequest: requestSitting }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LightTable, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "border-t border-line px-5 py-14 md:px-10",
						"aria-label": "Notes from clients",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto grid max-w-6xl gap-8 md:grid-cols-3",
							children: notes.map((note, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
								className: "unveil border-t border-line pt-4",
								style: { "--d": `${index * 90}ms` },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-display text-2xl text-ivory",
									children: [
										"“",
										note.quote,
										"”"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
									className: "mt-4 text-sm tracking-brand text-muted uppercase",
									children: note.by
								})]
							}, note.by))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Book, {
						session,
						setSession,
						resetToken
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-line px-5 py-12 md:px-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-poster text-ivory italic",
						children: "Oriel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [
							"Cinematic photography. Clerkenwell.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Frames on this page are reference studies, shown with thanks to their makers."
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "btn",
						href: "#top",
						children: "Back to the top"
					})]
				})
			}),
			active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbox, {
				work: active,
				onClose: () => setActiveId(null),
				onPrev: () => step(-1),
				onNext: () => step(1)
			}) : null
		]
	});
}
var SplitComponent = StudioPage;
export { SplitComponent as component };
