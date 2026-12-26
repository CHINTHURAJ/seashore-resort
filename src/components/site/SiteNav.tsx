import { Link } from "@tanstack/react-router";
import { Menu, X, Instagram, MessageCircle, CalendarDays, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Brand } from "./Brand";
import { BUSINESS } from "@/lib/resort-data";
import { useResortStore, bagCount } from "@/lib/resort-store";
export const PAGE_LINKS = [
  { to: "/stays", label: "Stays" },
  { to: "/packages", label: "Packages" },
  { to: "/experiences", label: "Experiences" },
  { to: "/gallery", label: "Gallery" },
  { to: "/travel", label: "Travel guide" },
  { to: "/contact", label: "Contact" },
  { to: "/faq", label: "FAQ" },
  { to: "/policies", label: "Policies" },
] as const;
export function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-2">
      <a className="social-link" href={BUSINESS.instagram} target="_blank" rel="noreferrer">
        <Instagram className="size-4" />
        Instagram
      </a>
      <a
        className="social-link border-whatsapp bg-whatsapp text-white hover:opacity-90"
        href={`https://wa.me/${BUSINESS.whatsapp}`}
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle className="size-4" />
        WhatsApp
      </a>
      <a className="social-link" href="tel:+918368540965">
        <Phone className="size-4" />
        83685 40965
      </a>
    </div>
  );
}
export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [waVisible, setWaVisible] = useState(true);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const bag = useResortStore((s) => s.bag);
  const setDrawer = useResortStore((s) => s.setDrawer);
  useEffect(() => {
    let ticking = false;
    let lastY = window.scrollY;
    let idleTimer: number | undefined;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY;
        const goingDown = y > lastY + 4;
        const goingUp = y < lastY - 4;
        if (goingDown && y > 120) {
          setNavVisible(false);
          setWaVisible(false);
          setOpen(false);
        } else if (goingUp || y <= 24) {
          setNavVisible(true);
          setWaVisible(true);
        }
        lastY = y;
        if (idleTimer) window.clearTimeout(idleTimer);
        if (!reduceMotion) idleTimer = window.setTimeout(() => setWaVisible(true), 900);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (idleTimer) window.clearTimeout(idleTimer);
    };
  }, []);
  return (
    <>
      <header
        className={`sticky top-0 z-30 border-b border-border/70 bg-card/95 text-foreground backdrop-blur transition-transform duration-300 ${navVisible ? "translate-y-0" : "-translate-y-full"}`}
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3 sm:px-6"
        >
          <Link to="/" aria-label="Seashore home" onClick={() => setOpen(false)}>
            <Brand />
          </Link>
          <div className="hidden items-center gap-5 text-sm font-medium xl:flex">
            {PAGE_LINKS.slice(0, 6).map((p) => (
              <Link
                key={p.to}
                to={p.to}
                activeProps={{ className: "text-lagoon-deep" }}
                className="transition-colors hover:text-lagoon-deep"
              >
                {p.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a
              href={BUSINESS.instagram}
              aria-label="Seashore on Instagram"
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full border border-border p-3 sm:block"
            >
              <Instagram className="size-4" />
            </a>
            <button
              onClick={() => setDrawer(true)}
              aria-label={`Open Trip Planner, ${bagCount(bag)} items`}
              className="flex items-center gap-2 rounded-full bg-secondary px-3 py-3 text-xs font-bold"
            >
              <CalendarDays className="size-4" />
              TRIP PLANNER ({bagCount(bag)})
            </button>
            <Link
              to="/booking"
              className="hidden rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground sm:block"
            >
              Enquire
            </Link>
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(!open)}
              className="rounded-full border border-border p-3 xl:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>
        {open && (
          <div
            id="site-menu"
            className="xl:hidden absolute inset-x-2 top-full max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-3xl border border-border bg-card p-3 shadow-2xl"
          >
            <nav aria-label="Mobile">
              {PAGE_LINKS.map((p) => (
                <Link
                  key={p.to}
                  to={p.to}
                  onClick={() => setOpen(false)}
                  activeProps={{ className: "bg-secondary font-semibold" }}
                  className="flex min-h-12 items-center justify-between rounded-2xl px-4 text-base"
                >
                  {p.label}
                  <span aria-hidden>›</span>
                </Link>
              ))}
            </nav>
            <div className="sticky bottom-0 mt-2 grid grid-cols-2 gap-2 border-t border-border bg-card pt-3 text-center text-sm font-semibold">
              <a href="tel:+918368540965" className="rounded-full border border-border py-3">
                Call
              </a>
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-whatsapp py-3 text-white"
              >
                WhatsApp
              </a>
              <Link
                to="/booking"
                onClick={() => setOpen(false)}
                className="col-span-2 rounded-full bg-primary py-4 text-primary-foreground"
              >
                Request Quote
              </Link>
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 py-2 underline"
              >
                Instagram
              </a>
            </div>
          </div>
        )}
      </header>
      <a
        href={`https://wa.me/${BUSINESS.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Send a WhatsApp enquiry to Seashore Beach Resort"
        className={`fixed right-4 z-40 flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-sm font-bold text-white shadow-2xl transition duration-300 hover:bg-whatsapp/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary ${waVisible ? "translate-y-0 opacity-100" : "translate-y-[140%] opacity-0"}`}
        style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
      >
        <MessageCircle className="size-4" />
        WhatsApp Enquiry
      </a>
    </>
  );
}
