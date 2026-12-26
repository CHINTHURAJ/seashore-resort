import { createPortal } from "react-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Search, X, Expand } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { GALLERY, GALLERY_FILTERS } from "@/lib/resort-data";
import { useResortStore } from "@/lib/resort-store";

/** Photos shown on the home page; the full set lives on /gallery. */
const HOME_GALLERY_IDS = ["g5", "g7", "g3", "g1", "g25"];

export function GalleryPreview() {
  const [open, setOpen] = useState<number | null>(null);
  const items = useMemo(
    () => HOME_GALLERY_IDS.flatMap((id) => GALLERY.filter((g) => g.id === id)),
    [],
  );
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-h"
      className="scroll-mt-24 px-4 py-10 sm:px-6 sm:py-14"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow flex items-center gap-3 text-lagoon-deep">
              Property gallery <span aria-hidden className="h-px w-12 bg-amber" />
            </p>
            <h2
              id="gallery-h"
              className="mt-3 font-display display-tight text-[clamp(2rem,5vw,3.5rem)]"
            >
              Every angle,{" "}
              <span className="font-script text-[1.15em] tracking-normal text-lagoon-deep normal-case">
                once.
              </span>
            </h2>
          </div>
          <Link
            to="/gallery"
            className="glass lift inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold"
          >
            View all {GALLERY.length} photos <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:grid-rows-2">
          {items.map((g, i) => (
            <li key={g.id} className={i === 0 ? "col-span-2 lg:row-span-2" : ""}>
              <button
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${g.title}`}
                className="group relative block size-full overflow-hidden rounded-3xl"
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 ease-expo group-hover:scale-105 ${i === 0 ? "aspect-[4/3] lg:aspect-auto lg:h-full" : "aspect-[4/3]"}`}
                />
                <span className="glass-dark absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-xl px-3 py-2 text-left text-alabaster">
                  <span className="block text-sm leading-tight font-semibold">{g.title}</span>
                  <span className="block text-[10px] tracking-[0.2em] text-alabaster/75 uppercase">
                    {g.filter}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox items={items} index={open} setIndex={setOpen} />
    </section>
  );
}

export function Gallery() {
  const { galleryFilter, gallerySearch, searchOpen } = useResortStore();
  const { setFilter, setSearch } = useResortStore.getState();
  const [open, setOpen] = useState<number | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const items = useMemo(() => {
    const q = gallerySearch.trim().toLowerCase();
    return GALLERY.filter(
      (g) =>
        (galleryFilter === "All" || g.filter === galleryFilter) &&
        (!q || `${g.title} ${g.alt}`.toLowerCase().includes(q)),
    );
  }, [galleryFilter, gallerySearch]);
  const counts = (f: string) =>
    f === "All" ? GALLERY.length : GALLERY.filter((g) => g.filter === f).length;

  return (
    <section id="gallery" aria-labelledby="gallery-h" className="scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-lagoon-deep">PROPERTY GALLERY</p>
          <h2
            id="gallery-h"
            className="mt-2 font-display display-tight text-4xl text-slate-950 sm:text-5xl"
          >
            Every angle,
            <br />
            once.
          </h2>
        </div>
        <label className="relative w-full sm:w-72">
          <span className="sr-only">Search photos</span>
          <Search
            className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-400"
            aria-hidden
          />
          <input
            ref={searchRef}
            value={gallerySearch}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search photos…"
            className="w-full glass rounded-full py-3 pr-4 pl-10 text-sm outline-hidden focus:ring-2 focus:ring-lagoon"
          />
        </label>
      </div>
      <div
        role="tablist"
        aria-label="Gallery categories"
        className="mt-6 flex gap-2 overflow-x-auto pb-1"
      >
        {GALLERY_FILTERS.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={galleryFilter === f}
            onClick={() => setFilter(f)}
            className={`shrink-0 min-h-11 rounded-full px-4 text-sm font-medium transition-colors ${galleryFilter === f ? "bg-obsidian text-white" : "glass text-foreground hover:bg-card"}`}
          >
            {f} ({counts(f)})
          </button>
        ))}
      </div>
      {items.length === 0 ? (
        <p className="mt-8 rounded-2xl bg-white p-8 text-center text-slate-500">
          No photos match “{gallerySearch}”.{" "}
          <button className="font-semibold text-lagoon-deep" onClick={() => setSearch("")}>
            Show all photos
          </button>
        </p>
      ) : (
        <motion.ul
          layout
          className="mt-6 grid auto-rows-[200px] grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {items.map((g, i) => (
              <motion.li
                key={g.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className={g.tall ? "sm:row-span-2" : ""}
              >
                <article className="group relative size-full overflow-hidden rounded-xl">
                  <button
                    onClick={() => setOpen(i)}
                    className="block size-full focus-visible:ring-2 focus-visible:ring-lagoon"
                    aria-label={`Open photo: ${g.title}`}
                  >
                    <img
                      src={g.src}
                      alt={g.alt}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 ease-expo group-hover:scale-105"
                    />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-t from-black/70 to-transparent p-3 text-left text-white">
                      <span>
                        <span className="block text-sm font-semibold">{g.title}</span>
                        <span className="block text-[10px] tracking-[0.15em] text-white/70 uppercase">
                          {g.filter}
                        </span>
                      </span>
                      <Expand className="size-4 opacity-70" aria-hidden />
                    </span>
                  </button>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
      <Lightbox items={items} index={open} setIndex={setOpen} />
    </section>
  );
}

function Lightbox({
  items,
  index,
  setIndex,
}: {
  items: typeof GALLERY;
  index: number | null;
  setIndex: (i: number | null) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const n = items.length;
  useEffect(() => {
    if (index === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((index + 1) % n);
      if (e.key === "ArrowLeft") setIndex((index - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, n, setIndex]);
  const item = index !== null ? items[index] : undefined;
  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          data-lightbox-open
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex flex-col bg-obsidian/95 p-4 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIndex(null);
          }}
        >
          <div className="flex items-center justify-between text-white">
            <span className="font-display tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
            <button
              ref={closeRef}
              onClick={() => setIndex(null)}
              aria-label="Close photo"
              className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <X className="size-5" />
            </button>
          </div>
          <div
            className="relative flex min-h-0 flex-1 items-center justify-center"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIndex(null);
            }}
          >
            <motion.img
              key={item.id}
              src={item.src}
              alt={item.alt}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="max-h-full max-w-full rounded-2xl object-contain"
            />
            <button
              aria-label="Previous photo"
              onClick={() => setIndex((index - 1 + n) % n)}
              className="absolute left-2 grid size-12 place-items-center rounded-full bg-white/90 text-obsidian"
            >
              <ArrowLeft className="size-5" />
            </button>
            <button
              aria-label="Next photo"
              onClick={() => setIndex((index + 1) % n)}
              className="absolute right-2 grid size-12 place-items-center rounded-full bg-white/90 text-obsidian"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
          <div className="pt-3 text-center text-white">
            <p className="font-semibold">{item.title}</p>
            <p className="text-sm text-white/60">{item.alt}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
