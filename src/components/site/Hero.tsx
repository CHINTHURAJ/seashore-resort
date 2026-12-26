import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  MapPin,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { scrollToId } from "@/lib/resort-store";
import { IMG, type ResortPackage } from "@/lib/resort-data";
export function ArrowDot({ dark = true }: { dark?: boolean }) {
  return (
    <span
      className={`grid size-8 shrink-0 place-items-center rounded-full ${dark ? "bg-obsidian text-white" : "bg-card text-foreground"}`}
    >
      <ArrowRight className="size-4" aria-hidden />
    </span>
  );
}
function CoastalWaves({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 220"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M0 120 C240 40 480 180 720 110 C960 40 1200 170 1440 90 L1440 220 L0 220 Z"
        fill="#56C8C8"
        opacity="0.12"
      />
      <path
        d="M0 160 C260 100 520 190 780 140 C1040 90 1240 180 1440 130 L1440 220 L0 220 Z"
        fill="#34D399"
        opacity="0.10"
      />
      <path
        d="M0 195 C300 155 650 210 950 175 C1150 152 1320 190 1440 170 L1440 220 L0 220 Z"
        fill="#FFA616"
        opacity="0.12"
      />
    </svg>
  );
}
const SLIDES = [
  { src: IMG.exterior, label: "Coastal retreat" },
  { src: IMG.palms, label: "Palm-fringed shores" },
  { src: IMG.lagoonAerial, label: "Island horizons" },
  { src: IMG.acBedroom, label: "Coastal comfort" },
];
export function Hero({ active }: { active: ResortPackage }) {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setSlide((s) => (s + 1) % SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);
  const change = (delta: number) => setSlide((s) => (s + delta + SLIDES.length) % SLIDES.length);
  return (
    <section className="p-2 sm:p-4" aria-label="Welcome to Seashore">
      <div className="relative isolate overflow-hidden rounded-3xl bg-obsidian text-white">
        <AnimatePresence initial={false}>
          <motion.img
            key={slide}
            src={SLIDES[slide]!.src}
            alt=""
            aria-hidden
            fetchPriority="high"
            initial={reduced ? { opacity: 0 } : { opacity: 0, x: "6%", scale: 1.08 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, x: "-4%" }}
            transition={{ duration: reduced ? 0 : 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 -z-20 size-full object-cover"
          />
        </AnimatePresence>
        <div className="hero-shade absolute inset-0 -z-10" />
        <CoastalWaves className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-36 w-full" />
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 pt-6 sm:px-10">
          <p className="flex items-center gap-2 text-xs tracking-wider text-white/80">
            <MapPin className="size-4" />
            AGATTI, LAKSHADWEEP
          </p>
          <span className="glass-dark rounded-full px-3 py-1.5 text-[10px] tracking-wider text-white">
            RATED 5.0 ON GOOGLE · 3 DELUXE ROOMS
          </span>
        </div>
        <div className="grid gap-8 px-6 pt-14 pb-12 sm:px-10 lg:grid-cols-[1fr_auto] lg:pt-20 lg:pb-20">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <p className="eyebrow text-primary">SEASHORE BEACH RESORT · AGATTI</p>
            <h1 className="mt-5 font-display display-tight text-[clamp(2.75rem,7.5vw,6.25rem)] text-white">
              Discover
              <br />
              <span className="font-script text-primary normal-case tracking-normal">
                your paradise.
              </span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-white/85">
              Premium beach homestay. Ocean-breeze comfort. A serene coastal retreat.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/booking"
                className="flex items-center gap-3 rounded-full bg-primary py-2 pr-2 pl-6 text-sm font-semibold text-obsidian lift"
              >
                Request Quote <ArrowDot />
              </Link>
              <Link
                to="/stays"
                className="glass-dark rounded-full px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                Explore Stays
              </Link>
            </div>
            <p className="glass-dark mt-5 inline-block rounded-full px-4 py-2 text-sm text-white">
              കടലിനോട് ചേർന്ന്, സമ്മർദ്ദങ്ങളിൽ നിന്നകലെ
            </p>
            <p className="mt-3 text-sm text-white/80">C-Form Approved · Permit Fee Separate</p>
          </motion.div>
          <p className="hidden max-w-[11rem] border-t border-white/30 pt-3 text-right text-xs tracking-[0.2em] text-white/80 lg:block">
            COASTAL LIVING FOR A SERENE TOMORROW
          </p>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-white/15 px-6 py-6 sm:px-10">
          <div>
            <p className="mb-3 text-xs tracking-[0.18em] text-white/70" aria-live="polite">
              0{slide + 1} / 04 — {SLIDES[slide]!.label}
            </p>
            <div className="flex gap-2">
              <button
                aria-label="Previous background"
                onClick={() => change(-1)}
                className="hero-control text-white"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                aria-label={paused ? "Play background slideshow" : "Pause background slideshow"}
                onClick={() => setPaused(!paused)}
                className="hero-control text-white"
              >
                {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
              </button>
              <button
                aria-label="Next background"
                onClick={() => change(1)}
                className="hero-control text-white"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
          <button
            onClick={() => scrollToId("explore")}
            className="flex items-center gap-3 text-xs font-semibold tracking-wider text-white"
          >
            EXPLORE THE ISLAND
            <ArrowDown className="size-5" />
          </button>
          <Link
            to="/gallery"
            className="glass flex max-w-full items-center gap-3 rounded-2xl p-3 pr-4 text-sm font-semibold text-foreground"
          >
            <img
              src={IMG.acBedroom}
              alt="Deluxe Room at Seashore Beach Resort"
              fetchPriority="high"
              className="h-12 w-14 rounded-lg object-cover"
            />
            <span className="text-left">
              <span className="block">Deluxe Room</span>
              <span className="block text-xs text-muted-foreground">
                Seasonal Tariff • Request Quote
              </span>
            </span>
            <ArrowRight className="ml-auto size-4 text-primary" />
          </Link>
        </div>
      </div>
    </section>
  );
}
