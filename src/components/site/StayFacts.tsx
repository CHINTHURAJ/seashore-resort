const BLOCKS = [
  {
    title: "Stay facts",
    items: [
      "3 Deluxe Rooms",
      "2 guests per room",
      "8 AM to 8 AM",
      "Kids below 7 free",
      "₹2,000 advance",
    ],
  },
  {
    title: "Before you arrive",
    items: [
      "Send dates on WhatsApp",
      "Pay ₹2,000 advance to confirm",
      "Full refund if cancelled more than 7 days before check-in",
      "Entry permit and C-Form are separate",
    ],
  },
  {
    title: "3 nights / 4 days",
    items: [
      "Day 1: arrival and lagoon sunset",
      "Day 2: Kalpitty and glass-bottom boat",
      "Day 3: kayaking and snorkelling",
      "Day 4: breakfast and airport drop",
    ],
  },
];

export function StayFacts() {
  return (
    <section className="mx-auto grid max-w-[1400px] gap-4 px-4 pt-10 sm:px-6 lg:grid-cols-3">
      {BLOCKS.map((b) => (
        <article key={b.title} className="rounded-3xl border border-border bg-card p-6">
          <h2 className="font-display text-xl">{b.title}</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {b.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}
