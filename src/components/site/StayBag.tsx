import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { format, addDays } from "date-fns";
import { X, Minus, Plus, Trash2, Copy, Check, MessageCircle, CalendarDays } from "lucide-react";
import { toast } from "sonner";
import type { ResortPackage } from "@/lib/resort-data";
import { BUSINESS } from "@/lib/resort-data";
import { useResortStore, bagCount, scrollToId } from "@/lib/resort-store";
import {
  priceLine,
  totalNights,
  datesValid,
  bookingMessage,
  inr,
  fmtDate,
  PHONE_RE,
} from "@/lib/pricing";
import { saveInquiry } from "@/lib/booking";

const iso = (d: Date) => format(d, "yyyy-MM-dd");
const fieldCls =
  "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-950 outline-hidden focus:ring-2 focus:ring-lagoon";

export function StayBag({
  packages,
  inline = false,
}: {
  packages: ResortPackage[];
  inline?: boolean;
}) {
  const s = useResortStore();
  const today = iso(new Date());
  const checkIn = s.checkIn || today;
  const checkOut = s.checkOut || iso(addDays(new Date(checkIn), 1));
  const nights = totalNights(checkIn, checkOut);
  const valid = datesValid(checkIn, checkOut);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState<"cloud" | "local" | null>(null);
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const firstNights = useRef(nights);

  useEffect(() => {
    if (nights !== firstNights.current) {
      firstNights.current = nights;
      setHint(`Nights updated: ${nights}`);
      const t = setTimeout(() => setHint(null), 2000);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [nights]);
  useEffect(() => {
    if (inline || !s.drawerOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") s.setDrawer(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [s.drawerOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  const lines = useMemo(
    () =>
      s.bag.flatMap((l) => {
        const p = packages.find((x) => x.id === l.id);
        if (!p) return [];
        return [
          {
            pkg: p,
            priced: priceLine(
              {
                title: p.title,
                basePrice: p.basePrice,
                billingType: p.billingType,
                quantity: l.quantity,
                pricePending: p.pricePending ?? false,
              },
              { nights, guests: s.guests, multiplier: s.multiplier },
            ),
          },
        ];
      }),
    [s.bag, packages, nights, s.guests, s.multiplier],
  );
  const total = lines.reduce((n, l) => n + l.priced.lineTotal, 0);
  const message = bookingMessage({
    name: s.guestName.trim(),
    phone: s.phone.trim(),
    checkIn,
    checkOut,
    nights,
    guests: s.guests,
    lines: lines.map((l) => l.priced),
    total,
  });

  const validate = () => {
    const e: typeof errors = {};
    if (!s.guestName.trim()) e.name = "Please enter your name";
    else if (s.guestName.trim().length > 100) e.name = "Name is too long";
    if (!PHONE_RE.test(s.phone.trim())) e.phone = "Enter a 10-digit mobile number (optional +91)";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const confirm = async () => {
    if (busy || !validate() || !valid || lines.length === 0) return;
    setBusy(true);
    const wa = window.open(
      `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener",
    );
    const destination = await saveInquiry({
      guest_name: s.guestName.trim(),
      phone: s.phone.trim(),
      check_in: checkIn,
      check_out: checkOut,
      total_nights: nights,
      total_guests: s.guests,
      room_multiplier: s.multiplier,
      items: lines.map((l) => ({
        id: l.pkg.id,
        title: l.pkg.title,
        quantity: l.priced.quantity,
        breakdown: l.priced.breakdown,
        line_total: l.priced.lineTotal,
      })),
      grand_total_inr: total,
      message,
    });
    setSaved(destination);
    setDone(true);
    setBusy(false);
    if (!wa)
      toast("WhatsApp didn't open", {
        description: "Use Copy Booking Summary and paste it into a message.",
      });
  };
  const copy = async () => {
    let copiedSuccessfully = false;
    try {
      await navigator.clipboard.writeText(message);
      copiedSuccessfully = true;
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = message;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      copiedSuccessfully = document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    if (copiedSuccessfully) {
      setCopied(true);
      toast.success("Copied!", { description: "Booking summary copied to clipboard" });
      setTimeout(() => setCopied(false), 2000);
    } else {
      toast.error("Couldn't copy — please select the text manually");
    }
  };
  const addPref = (id: string) => {
    if (id && !s.bag.some((l) => l.id === id)) s.add(id);
  };

  return (
    <AnimatePresence>
      {(inline || s.drawerOpen) && (
        <div className={inline ? "relative mx-auto max-w-3xl" : "fixed inset-0 z-50"}>
          {!inline && (
            <motion.div
              className="absolute inset-0 bg-obsidian/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => s.setDrawer(false)}
            />
          )}
          <motion.aside
            role={inline ? undefined : "dialog"}
            aria-modal={inline ? undefined : true}
            aria-labelledby={inline ? "booking-h" : "bag-h"}
            initial={{ x: inline ? 0 : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 32 }}
            className={
              inline
                ? "flex flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm"
                : "absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-alabaster shadow-2xl"
            }
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-4">
              <div>
                <h2
                  id={inline ? "booking-h" : "bag-h"}
                  className="font-display text-lg tracking-wide text-slate-950"
                >
                  TRIP PLANNER ({bagCount(s.bag)})
                </h2>
                <p className="text-xs text-muted-foreground">
                  Estimate — To be confirmed{" "}
                  {lines.some((l) => !l.priced.pricePending) ? inr(total) : ""}
                </p>
              </div>
              {!inline && (
                <button
                  ref={closeRef}
                  onClick={() => s.setDrawer(false)}
                  aria-label="Close Trip Planner"
                  className="grid size-10 place-items-center rounded-full hover:bg-slate-100"
                >
                  <X className="size-5" />
                </button>
              )}
            </div>
            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              {lines.length === 0 ? (
                <div className="rounded-2xl bg-white p-8 text-center">
                  <CalendarDays className="mx-auto size-8 text-lagoon-deep" aria-hidden />
                  <p className="mt-3 font-semibold text-slate-950">
                    No stays or tours selected yet
                  </p>
                  <Link
                    to="/stays"
                    onClick={() => s.setDrawer(false)}
                    className="mt-4 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
                  >
                    Explore stays
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3">
                  {lines.map(({ pkg, priced }) => (
                    <li key={pkg.id} className="rounded-2xl bg-white p-3">
                      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3">
                        <img src={pkg.image} alt="" className="size-14 rounded-lg object-cover" />
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-slate-950">{pkg.title}</p>
                          <p className="text-xs text-slate-500">
                            Price on Enquiry •{" "}
                            {pkg.billingType === "nightly" ? "nightly stay" : "package"}
                          </p>
                        </div>
                        <button
                          onClick={() => s.remove(pkg.id)}
                          aria-label={`Remove ${pkg.title}`}
                          className="grid size-8 place-items-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-lagoon-deep"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1 rounded-full border border-slate-200">
                          <button
                            onClick={() => s.setQty(pkg.id, priced.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="grid size-8 place-items-center"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm tabular-nums">
                            {priced.quantity}
                          </span>
                          <button
                            onClick={() => s.setQty(pkg.id, priced.quantity + 1)}
                            aria-label="Increase quantity"
                            className="grid size-8 place-items-center"
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                        <p className="font-display text-slate-950">
                          {priced.pricePending ? "To confirm" : inr(priced.lineTotal)}
                        </p>
                      </div>
                      <p
                        className="mt-2 rounded-full px-3 py-1 text-[11px] font-medium"
                        style={{ backgroundColor: `${pkg.accent}22`, color: "#020617" }}
                      >
                        {priced.breakdown}
                      </p>
                    </li>
                  ))}
                </ul>
              )}

              <div className="space-y-3 rounded-2xl bg-white p-4">
                <div className="grid grid-cols-2 gap-3">
                  <label className="block text-xs font-semibold text-slate-600">
                    Check-in*
                    <input
                      type="date"
                      min={today}
                      value={checkIn}
                      onChange={(e) => s.setField("checkIn", e.target.value)}
                      className={`${fieldCls} mt-1`}
                    />
                  </label>
                  <label className="block text-xs font-semibold text-slate-600">
                    Check-out*
                    <input
                      type="date"
                      min={iso(addDays(new Date(checkIn), 1))}
                      value={checkOut}
                      onChange={(e) => s.setField("checkOut", e.target.value)}
                      className={`${fieldCls} mt-1`}
                    />
                  </label>
                </div>
                {!valid && (
                  <p role="alert" className="text-xs font-medium text-destructive">
                    Check-out must be after Check-in
                  </p>
                )}
                <p className="text-xs text-slate-500">
                  {nights} night{nights === 1 ? "" : "s"} • Check-in {fmtDate(checkIn)} → Check-out{" "}
                  {fmtDate(checkOut)} • {s.guests} guest{s.guests === 1 ? "" : "s"}
                  {hint && (
                    <span className="ml-2 font-semibold text-lagoon-deep" aria-live="polite">
                      {hint}
                    </span>
                  )}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600">Total Guests</span>
                  <div className="flex items-center gap-1 rounded-full border border-slate-200">
                    <button
                      onClick={() => s.setGuests(s.guests - 1)}
                      disabled={s.guests <= 1}
                      aria-label="Fewer guests"
                      className="grid size-9 place-items-center disabled:opacity-30"
                    >
                      <Minus className="size-4" />
                    </button>
                    <span className="w-6 text-center tabular-nums" aria-live="polite">
                      {s.guests}
                    </span>
                    <button
                      onClick={() => s.setGuests(s.guests + 1)}
                      disabled={s.guests >= 12}
                      aria-label="More guests"
                      className="grid size-9 place-items-center disabled:opacity-30"
                    >
                      <Plus className="size-4" />
                    </button>
                  </div>
                </div>
                <label className="block text-xs font-semibold text-slate-600">
                  Room Preference
                  <select
                    value=""
                    onChange={(e) => addPref(e.target.value)}
                    className={`${fieldCls} mt-1`}
                  >
                    <option value="">Add a stay or package…</option>
                    {packages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title} — Price on Enquiry
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-xs font-semibold text-slate-600">
                  Guest Name*
                  <input
                    value={s.guestName}
                    maxLength={100}
                    onChange={(e) => s.setField("guestName", e.target.value)}
                    aria-invalid={!!errors.name}
                    className={`${fieldCls} mt-1`}
                    autoComplete="name"
                  />
                  {errors.name && (
                    <span role="alert" className="mt-1 block text-destructive">
                      {errors.name}
                    </span>
                  )}
                </label>
                <label className="block text-xs font-semibold text-slate-600">
                  Phone / WhatsApp*
                  <input
                    value={s.phone}
                    maxLength={16}
                    inputMode="tel"
                    onChange={(e) => s.setField("phone", e.target.value)}
                    placeholder="+91 98765 43210"
                    aria-invalid={!!errors.phone}
                    className={`${fieldCls} mt-1`}
                    autoComplete="tel"
                  />
                  {errors.phone && (
                    <span role="alert" className="mt-1 block text-destructive">
                      {errors.phone}
                    </span>
                  )}
                </label>
              </div>
              {lines.length > 0 && (
                <dl className="space-y-1 rounded-2xl bg-white p-4 text-sm">
                  {lines.map(({ pkg, priced }) => (
                    <div key={pkg.id} className="flex justify-between gap-3 text-slate-500">
                      <dt className="truncate">{pkg.title}</dt>
                      <dd className="tabular-nums">
                        {priced.pricePending ? "To confirm" : inr(priced.lineTotal)}
                      </dd>
                    </div>
                  ))}
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-slate-700">
                    <dt>Subtotal</dt>
                    <dd>{inr(total)}</dd>
                  </div>
                  <div className="flex justify-between font-display text-lg text-slate-950">
                    <dt>Estimate — To be confirmed</dt>
                    <dd>{lines.every((l) => l.priced.pricePending) ? "On enquiry" : inr(total)}</dd>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Final price, availability and payment terms are confirmed by the resort.
                    Unpriced tour items are not included in this estimate.
                  </p>
                </dl>
              )}
            </div>
            <div className="space-y-2 border-t border-slate-200 bg-white p-5">
              {done ? (
                <div className="flex items-center justify-between gap-3 rounded-xl bg-online/15 p-3 text-sm font-medium text-slate-950">
                  <span className="flex items-center gap-2">
                    <Check className="size-4" aria-hidden />
                    {saved === "cloud"
                      ? "Enquiry saved to the resort"
                      : "Enquiry kept in this browser"}{" "}
                    • Send your message in WhatsApp
                  </span>
                  <button
                    onClick={() => {
                      s.clearBag();
                      setDone(false);
                    }}
                    className="rounded-full bg-obsidian px-3 py-1.5 text-xs text-white"
                  >
                    Clear Trip
                  </button>
                </div>
              ) : (
                <button
                  onClick={confirm}
                  disabled={busy || !valid || lines.length === 0}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold tracking-wide text-primary-foreground lift disabled:opacity-40"
                >
                  <MessageCircle className="size-4" aria-hidden />
                  {busy ? "Saving enquiry…" : "SEND ENQUIRY VIA WHATSAPP"}
                </button>
              )}
              <button
                onClick={copy}
                disabled={lines.length === 0}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-slate-50 disabled:opacity-40"
              >
                {copied ? (
                  <>
                    <Check className="size-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="size-4" />
                    Copy Booking Summary
                  </>
                )}
              </button>
              <a
                href="tel:+918368540965"
                className="block text-center text-sm font-semibold text-lagoon-deep"
              >
                Call 83685 40965
              </a>
              <p className="text-center text-[11px] text-slate-500">
                Paste it into Instagram DM @seashorebeach_resort or WhatsApp if WhatsApp does not
                open.
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
