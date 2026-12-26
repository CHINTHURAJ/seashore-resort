import type { ReactNode } from "react";

const WA = "https://wa.me/918368540965";

export function PageBanner({ image }: { image: string }) {
  return (
    <figure className="mt-6">
      <img
        src={`/images/location/${image}.webp`}
        alt="Lakshadweep island scene, illustrative"
        className="h-48 w-full rounded-3xl object-cover sm:h-72"
      />
      <figcaption className="mt-2 text-xs text-muted-foreground">
        Illustrative island scene, not the property.
      </figcaption>
    </figure>
  );
}

export function InfoPage({
  title,
  points,
  children,
}: {
  title: string;
  points: string[];
  children?: ReactNode;
}) {
  return (
    <main className="page-enter mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl sm:text-5xl">{title}</h1>
      <PageBanner image="agatti-island-aerial-lagoon-view-lakshadweep" />
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {points.map((p) => (
          <li key={p} className="rounded-3xl border border-border bg-card p-5">
            {p}
          </li>
        ))}
      </ul>
      {children}
      <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
        <a href="/booking" className="rounded-full bg-primary px-6 py-3 text-primary-foreground">
          Request Quote
        </a>
        <a
          href={WA}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-border px-6 py-3"
        >
          WhatsApp
        </a>
      </div>
    </main>
  );
}
