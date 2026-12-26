import { createPortal } from "react-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Search, X, Expand } from "lucide-react";
import { GALLERY, GALLERY_FILTERS } from "@/lib/resort-data";
import { useResortStore } from "@/lib/resort-store";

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
    <section
      id="gallery"
      aria-labelledby="gallery-h"
      className="mx-auto max-w-[1400px] scroll-mt-4 px-4 pt-16 sm:px-6"
    >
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
            className="w-full rounded-full border border-slate-200 bg-white py-3 pr-4 pl-10 text-sm outline-hidden focus:ring-2 focus:ring-lagoon"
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
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${galleryFilter === f ? "bg-obsidian text-white" : "bg-white text-slate-700 hover:bg-slate-100"}`}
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
