import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import { ArrowLeft, ArrowRight, MapPin, Check } from "lucide-react";
import { toast } from "sonner";
import { OCCUPANCY, type ResortPackage } from "@/lib/resort-data";
import { useResortStore } from "@/lib/resort-store";
import { inr } from "@/lib/pricing";

const SPRING = { type: "spring", stiffness: 170, damping: 26, mass: 0.85 } as const;
const mod = (n: number, m: number) => ((n % m) + m) % m;

function Card({
  pkg,
  offset,
  onFocus,
  dragX,
  reduced,
}: {
  pkg: ResortPackage;
  offset: number;
  onFocus: () => void;
  dragX: ReturnType<typeof useMotionValue<number>>;
  reduced: boolean;
}) {
  const imgX = useTransform(dragX, [-300, 300], [12, -12]);
  const abs = Math.abs(offset);
  return (
    <motion.div
      className="absolute inset-y-0 left-1/2 w-[72%] -translate-x-1/2 sm:w-[62%]"
      initial={false}
      animate={{
        x: `${offset * 68}%`,
        rotateY: offset * -28,
        scale: 1 - abs * 0.14,
        opacity: abs > 1 ? 0 : abs === 1 ? 0.7 : 1,
        zIndex: 10 - abs,
      }}
      transition={reduced ? { duration: 0 } : SPRING}
      style={{ transformStyle: "preserve-3d", pointerEvents: abs > 1 ? "none" : "auto" }}
    >
      <button
        type="button"
        onClick={onFocus}
        tabIndex={offset === 0 ? -1 : 0}
        aria-label={offset === 0 ? pkg.title : `Show ${pkg.title}`}
        className="relative block size-full overflow-hidden rounded-2xl shadow-2xl"
        style={{ outlineColor: pkg.accent }}
      >
        <motion.img
          src={pkg.image}
          alt={`${pkg.title} at Seashore Beach Resort, Agatti Island`}
          draggable={false}
          className="absolute inset-0 size-[110%] max-w-none -left-[5%] object-cover"
          style={{ x: reduced ? 0 : imgX }}
        />
        <span className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
        {offset === 0 && (
          <span className="absolute inset-x-3 bottom-3 block rounded-2xl bg-white/95 p-3 text-left text-slate-950 backdrop-blur sm:inset-x-4 sm:bottom-4 sm:p-4">
            <span className="flex items-start justify-between gap-2">
              <span className="min-w-0">
                <span className="block truncate font-bold">{pkg.title}</span>
                <span className="flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="size-3" style={{ color: pkg.accent }} aria-hidden />
                  Agatti Island, Lakshadweep
                </span>
              </span>
              <span className="shrink-0 font-display text-lg">Price on Enquiry</span>
            </span>
            <span className="mt-2 hidden flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-600 sm:flex">
              {pkg.specs.map((s) => (
                <span key={s} className="flex items-center gap-1">
                  <Check className="size-3" style={{ color: pkg.accent }} aria-hidden />
                  {s}
                </span>
              ))}
            </span>
          </span>
        )}
      </button>
    </motion.div>
  );
}

export function Configurator({ packages }: { packages: ResortPackage[] }) {
  const count = packages.length;
  const { activeIndex, occupancyId, multiplier } = useResortStore();
  const { go, jump, setOccupancy, add, setDrawer } = useResortStore.getState();
  const reduced = !!useReducedMotion();
  const dragX = useMotionValue(0);
  const active = packages[activeIndex] ?? packages[0]!;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const s = useResortStore.getState();
      const t = e.target as HTMLElement | null;
      if (
        s.drawerOpen ||
        document.querySelector("[data-lightbox-open]") ||
        (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName))
      )
        return;
      if (e.key === "ArrowRight") go(1, count);
      else if (e.key === "ArrowLeft") go(-1, count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count, go]);

  const onPan = (_: unknown, i: PanInfo) => dragX.set(i.offset.x);
  const onPanEnd = (_: unknown, i: PanInfo) => {
    const power = i.offset.x + i.velocity.x * 0.2;
    const steps =
      Math.abs(power) > 90 ? Math.max(1, Math.min(2, Math.round(Math.abs(power) / 260))) : 0;
    if (steps) go(power < 0 ? steps : -steps, count);
    animate(dragX, 0, SPRING);
  };

  const addToBag = () => {
    add(active.id);
    toast.success("Added to Trip Planner", {
      description: active.title,
      action: { label: "Open", onClick: () => setDrawer(true) },
    });
  };

  return (
    <section
      id="stays"
      aria-labelledby="stays-h"
      className="mx-auto max-w-[1400px] scroll-mt-4 px-4 pt-10 sm:px-6"
    >
      <div
        className="overflow-hidden rounded-3xl bg-white transition-shadow duration-700 ease-expo"
        style={{ boxShadow: `0 30px 80px -30px ${active.bg}, 0 0 0 1px ${active.accent}22` }}
      >
        <div className="grid lg:grid-cols-[42fr_58fr]">
          <div className="flex flex-col p-6 sm:p-10">
            <p className="eyebrow transition-colors duration-700" style={{ color: active.accent }}>
              {active.code}
            </p>
            <h2
              id="stays-h"
              className="mt-3 font-display display-tight text-[clamp(2.5rem,5.5vw,4.5rem)] text-slate-950"
            >
              {active.headline[0]}
              <br />
              <span
                className="transition-colors duration-700"
                style={{ color: active.accent, WebkitTextStroke: "0px" }}
              >
                {active.headline[1]}
              </span>
            </h2>
            <p className="mt-4 max-w-md text-slate-500">{active.description}</p>

            <div className="mt-5">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-400">
                OCCUPANCY
              </p>
              <div role="radiogroup" aria-label="Occupancy" className="mt-2 flex flex-wrap gap-2">
                {OCCUPANCY.slice(0, 1).map((o) => (
                  <button
                    key={o.id}
                    role="radio"
                    aria-checked={occupancyId === o.id}
                    onClick={() => setOccupancy(o.id, o.multiplier)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${occupancyId === o.id ? "border-obsidian bg-obsidian text-white" : "border-slate-200 text-slate-700 hover:border-slate-400"}`}
                  >
                    {o.label} ({o.multiplier.toFixed(o.multiplier === 1.65 ? 2 : 1)}x)
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-slate-200 pt-6">
              <div>
                <p
                  className="font-display text-[clamp(2.25rem,4vw,3rem)] leading-none text-slate-950"
                  aria-live="polite"
                >
                  Price on Enquiry
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {active.pricePending
                    ? "Tariff awaiting confirmation"
                    : "Seasonal Tariff · Request Quote"}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {active.unitLabel}
                  {multiplier !== 1 ? ` • ${multiplier}x applied` : ""}
                </p>
              </div>
              <button
                onClick={addToBag}
                className="flex items-center gap-3 rounded-full py-1.5 pr-1.5 pl-6 text-sm font-bold tracking-wide text-obsidian lift"
                style={{ backgroundColor: active.accent }}
              >
                ADD TO TRIP{" "}
                <span className="grid size-9 place-items-center rounded-full bg-obsidian text-white">
                  <ArrowRight className="size-4" aria-hidden />
                </span>
              </button>
            </div>
            <p className="mt-6 text-xs text-muted-foreground">
              Final terms are confirmed on WhatsApp.
            </p>
          </div>

          <div
            className="relative flex flex-col overflow-hidden transition-colors duration-700 ease-expo"
            style={{ backgroundColor: active.bg }}
          >
            <div
              aria-hidden
              className="absolute inset-0 opacity-60 transition-all duration-700"
              style={{
                background: `radial-gradient(circle at 50% 40%, ${active.accent}40, transparent 60%)`,
              }}
            />
            <motion.div
              aria-roledescription="carousel"
              aria-label="Stays and packages"
              onPan={onPan}
              onPanEnd={onPanEnd}
              className="relative h-[380px] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[480px] lg:h-[540px]"
              style={{ perspective: 1400 }}
            >
              <motion.div
                className="absolute inset-0 py-8"
                style={{ x: dragX, transformStyle: "preserve-3d" }}
              >
                {packages.map((p, i) => (
                  <Card
                    key={p.id}
                    pkg={p}
                    offset={
                      mod(i - activeIndex + Math.floor(count / 2), count) - Math.floor(count / 2)
                    }
                    onFocus={() => jump(i, count)}
                    dragX={dragX}
                    reduced={reduced}
                  />
                ))}
              </motion.div>
            </motion.div>
            <div className="relative flex h-auto items-center gap-3 border-t border-white/10 p-3 lg:h-[120px]">
              <div className="min-w-0 flex-1">
                <p className="mb-1.5 text-[10px] tracking-[0.2em] text-white/60">
                  EXPLORE BY STAY & PACKAGE
                </p>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {packages.map((p, i) => (
                    <button
                      key={p.id}
                      onClick={() => jump(i, count)}
                      aria-label={`${p.title}, Price on Enquiry`}
                      aria-current={i === activeIndex}
                      className="flex w-40 shrink-0 items-center gap-2 rounded-xl border bg-white/10 p-1.5 text-left text-white backdrop-blur transition-colors"
                      style={{
                        borderColor: i === activeIndex ? p.accent : "rgb(255 255 255 / 0.1)",
                      }}
                    >
                      <img
                        src={p.image}
                        alt=""
                        loading="lazy"
                        className="size-10 shrink-0 rounded-lg object-cover"
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-[11px] font-semibold">{p.title}</span>
                        <span className="block text-[10px] text-white/60">Price on Enquiry</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 text-white">
                <span className="font-display text-sm tabular-nums" aria-live="polite">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </span>
                <button
                  aria-label="Previous stay"
                  onClick={() => go(-1, count)}
                  className="grid size-10 place-items-center rounded-full border border-white/25 hover:bg-white/15"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <button
                  aria-label="Next stay"
                  onClick={() => go(1, count)}
                  className="grid size-10 place-items-center rounded-full border border-white/25 hover:bg-white/15"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
