import { differenceInCalendarDays, format, parseISO, isValid } from "date-fns";
import type { BillingType } from "./resort-data";

export const inr = (n: number) =>
  !n ? "Request Quote" : "₹" + Math.round(n).toLocaleString("en-IN");
export const fmtMult = (m: number) => `${m.toFixed((m * 10) % 1 === 0 ? 1 : 2)}x`;

export function totalNights(checkIn: string, checkOut: string) {
  const a = parseISO(checkIn),
    b = parseISO(checkOut);
  if (!isValid(a) || !isValid(b)) return 1;
  return Math.max(1, differenceInCalendarDays(b, a));
}
export function datesValid(checkIn: string, checkOut: string) {
  const a = parseISO(checkIn),
    b = parseISO(checkOut);
  return isValid(a) && isValid(b) && differenceInCalendarDays(b, a) > 0;
}

export interface LineInput {
  title: string;
  basePrice: number;
  billingType: BillingType;
  quantity: number;
  pricePending?: boolean;
}
export interface PricedLine extends LineInput {
  lineTotal: number;
  breakdown: string;
}

export function priceLine(
  item: LineInput,
  ctx: { nights: number; guests: number; multiplier: number },
): PricedLine {
  if (item.pricePending)
    return { ...item, lineTotal: 0, breakdown: "Price on Enquiry — To be confirmed" };
  const m = ctx.multiplier;
  const qty = item.quantity > 1 ? ` × ${item.quantity}` : "";
  if (item.billingType === "nightly") {
    return {
      ...item,
      lineTotal: Math.round(item.basePrice * m * ctx.nights * item.quantity),
      breakdown: `${inr(item.basePrice)} × ${ctx.nights} night${ctx.nights === 1 ? "" : "s"} × ${fmtMult(m)}${qty}`,
    };
  }
  return {
    ...item,
    lineTotal: Math.round(item.basePrice * m * ctx.guests * item.quantity),
    breakdown: `${inr(item.basePrice)} × ${ctx.guests} guest${ctx.guests === 1 ? "" : "s"} × ${fmtMult(m)}${qty}`,
  };
}

export const fmtDate = (iso: string) => {
  const d = parseISO(iso);
  return isValid(d) ? format(d, "dd MMM yyyy") : iso;
};

export function bookingMessage(p: {
  name: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  lines: PricedLine[];
  total: number;
}) {
  return [
    "Hello Seashore Beach Resort — New Booking ENQUIRY (price to confirm)",
    `Guest: ${p.name}`,
    `Phone: ${p.phone}`,
    `Check-in: ${fmtDate(p.checkIn)}`,
    `Check-out: ${fmtDate(p.checkOut)}`,
    `Total Nights: ${p.nights}`,
    `Guests: ${p.guests}`,
    "Package list:",
    ...p.lines.map((l) =>
      l.pricePending
        ? `• ${l.title} — Price on Enquiry — To be confirmed`
        : `• ${l.title} — ${l.breakdown} = ${inr(l.lineTotal)} (estimate)`,
    ),
    `Estimate: ${inr(p.total)} — To be confirmed${p.lines.some((l) => l.pricePending) ? " (excludes unpriced items)" : ""}`,
    "ENQUIRY ONLY — Final price, availability, inclusions and payment terms to confirm on WhatsApp / call 83685 40965.",
    "Agatti Island, Lakshadweep 682553 — Steps from the sea, miles from stress",
  ].join("\n");
}

export const PHONE_RE = /^(\+?91[\s-]?)?[6-9]\d{9}$/;
