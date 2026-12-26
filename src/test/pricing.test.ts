import { describe, it, expect } from "vitest";
import { priceLine, totalNights, inr, datesValid, bookingMessage, PHONE_RE } from "@/lib/pricing";

describe("pricing", () => {
  it("nightly = base × multiplier × nights × qty", () => {
    expect(
      priceLine(
        { title: "L", basePrice: 4500, billingType: "nightly", quantity: 1 },
        { nights: 3, guests: 2, multiplier: 1 },
      ).lineTotal,
    ).toBe(13500);
    expect(
      priceLine(
        { title: "L", basePrice: 4500, billingType: "nightly", quantity: 2 },
        { nights: 2, guests: 9, multiplier: 1.65 },
      ).lineTotal,
    ).toBe(29700);
  });
  it("package = base × multiplier × guests × qty, independent of nights", () => {
    const a = priceLine(
      { title: "A", basePrice: 12500, billingType: "package", quantity: 1 },
      { nights: 1, guests: 2, multiplier: 1.3 },
    );
    const b = priceLine(
      { title: "A", basePrice: 12500, billingType: "package", quantity: 1 },
      { nights: 9, guests: 2, multiplier: 1.3 },
    );
    expect(a.lineTotal).toBe(32500);
    expect(b.lineTotal).toBe(32500);
    expect(a.breakdown).toBe("₹12,500 × 2 guests × 1.3x");
  });
  it("nights at least 1, checkout must follow checkin", () => {
    expect(totalNights("2026-12-12", "2026-12-15")).toBe(3);
    expect(totalNights("2026-12-12", "2026-12-12")).toBe(1);
    expect(datesValid("2026-12-12", "2026-12-12")).toBe(false);
  });
  it("Indian number format", () => {
    expect(inr(123450)).toBe("₹1,23,450");
  });
  it("phone: 10 digits with optional +91", () => {
    expect(PHONE_RE.test("9400000000")).toBe(true);
    expect(PHONE_RE.test("+91 9400000000")).toBe(true);
    expect(PHONE_RE.test("12345")).toBe(false);
  });
  it("message structure", () => {
    const m = bookingMessage({
      name: "A",
      phone: "9",
      checkIn: "2026-12-12",
      checkOut: "2026-12-13",
      nights: 1,
      guests: 2,
      lines: [],
      total: 0,
    });
    expect(m.split("\n")[0]).toBe(
      "Hello Seashore Beach Resort — New Booking ENQUIRY (price to confirm)",
    );
    expect(m).toContain("Check-in: 12 Dec 2026");
  });
});
