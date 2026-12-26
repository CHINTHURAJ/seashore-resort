import { useEffect, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { z } from "zod";
import { useResortStore } from "@/lib/resort-store";
import type { ResortPackage } from "@/lib/resort-data";

const schema = z
  .object({
    arrival: z.string().min(1, "Please select travel dates."),
    departure: z.string().min(1, "Please select travel dates."),
    origin: z.string(),
    adults: z.coerce.number().int().min(1, "Please add at least 1 adult."),
    children: z.coerce.number().int().min(0),
    ages: z.string(),
    rooms: z.coerce.number().int().min(1, "Please add at least 1 room.").max(3, "We have 3 rooms."),
    phone: z
      .string()
      .regex(/^\+[\d\s-]{8,18}$/, "Add your WhatsApp number with country code, e.g. +91."),
  })
  .refine((v) => !v.arrival || v.departure > v.arrival, {
    path: ["departure"],
    message: "Departure must be after arrival.",
  })
  .refine((v) => v.children === 0 || v.ages.trim() !== "", {
    path: ["ages"],
    message: "Please add children’s ages.",
  });

const input = "mt-1 w-full rounded-xl border border-border bg-white px-3 py-3 text-base";
const FIELDS = [
  ["name", "Your name (optional)", "text"],
  ["arrival", "Arrival date", "date"],
  ["departure", "Departure date", "date"],
  ["origin", "Origin place", "text"],
  ["adults", "Adults", "number"],
  ["children", "Children", "number"],
  ["ages", "Children’s ages", "text"],
  ["rooms", "Rooms", "number"],
  ["phone", "WhatsApp number", "tel"],
] as const;
const SELECTS = [
  [
    "interest",
    "Package interest",
    ["3N/4D Package", "Custom Dates", "Stay Enquiry", "Scuba Add-on Enquiry"],
  ],
  ["scuba", "Scuba interest", ["Not sure", "Yes", "No"]],
] as const;
const START: Record<string, string> = {
  name: "",
  arrival: "",
  departure: "",
  origin: "",
  adults: "2",
  children: "0",
  ages: "",
  rooms: "1",
  phone: "+91 ",
  interest: "3N/4D Package",
  scuba: "Not sure",
  message: "",
};

function enquiryId() {
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
  return `SEA-${day.replaceAll("-", "")}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function StayBag({
  packages,
  inline = false,
}: {
  packages: ResortPackage[];
  inline?: boolean;
}) {
  const s = useResortStore();
  const [form, setForm] = useState(START);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<{ id: string; url: string } | null>(null);
  const open = inline || s.drawerOpen;

  useEffect(() => {
    if (inline || !s.drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && s.setDrawer(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [inline, s.drawerOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!open) return null;
  const set = (k: string, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setSent(null);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      setErrors(Object.fromEntries(result.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    const id = enquiryId();
    const chosen = s.bag.flatMap((l) => packages.filter((p) => p.id === l.id).map((p) => p.title));
    const text = [
      "Hi Seashore Beach Resort, I would like a quote.",
      `Enquiry ID: ${id}`,
      ...[...FIELDS, ...SELECTS].map(([k, label]) => `${label}: ${form[k] || "-"}`),
      `Selected: ${chosen.join(", ") || "-"}`,
      `Message: ${form["message"] || "-"}`,
    ].join("\n");
    const url = `https://wa.me/918368540965?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent({ id, url });
  };

  const body = (
    <form noValidate onSubmit={submit} className="grid grid-cols-2 gap-3 p-5 text-sm font-semibold">
      {FIELDS.map(([k, label, type]) => (
        <label
          key={k}
          className={k === "name" || k === "phone" || k === "origin" ? "col-span-2" : ""}
        >
          {label}
          <input
            className={input}
            type={type}
            min={type === "number" ? 0 : undefined}
            value={form[k]}
            onChange={(e) => set(k, e.target.value)}
            aria-invalid={!!errors[k]}
          />
          {errors[k] && (
            <span role="alert" className="mt-1 block text-xs text-destructive">
              {errors[k]}
            </span>
          )}
        </label>
      ))}
      {SELECTS.map(([k, label, options]) => (
        <label key={k}>
          {label}
          <select className={input} value={form[k]} onChange={(e) => set(k, e.target.value)}>
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
      ))}
      <label className="col-span-2">
        Message (optional)
        <textarea
          className={input}
          rows={3}
          value={form["message"]}
          onChange={(e) => set("message", e.target.value)}
        />
      </label>
      <button className="col-span-2 rounded-full bg-primary py-4 text-primary-foreground">
        Send on WhatsApp
      </button>
      {sent && (
        <p role="status" className="col-span-2 rounded-xl bg-secondary p-4 font-normal">
          Enquiry ready. Your Enquiry ID is <b>{sent.id}</b>. Press send in WhatsApp to complete it.
          This is not a confirmed booking.
          <a
            className="mt-2 block font-semibold underline"
            href={sent.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open WhatsApp Again
          </a>
        </p>
      )}
    </form>
  );

  if (inline)
    return <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-card">{body}</div>;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-obsidian/50">
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Trip Planner"
        className="h-full w-full max-w-md overflow-y-auto bg-alabaster"
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-border bg-white px-5 py-3">
          <h2 className="font-display text-lg">Trip Planner</h2>
          <button
            type="button"
            aria-label="Close Trip Planner"
            onClick={() => s.setDrawer(false)}
            className="grid size-11 place-items-center rounded-full"
          >
            <X className="size-5" />
          </button>
        </div>
        {body}
      </aside>
    </div>
  );
}
