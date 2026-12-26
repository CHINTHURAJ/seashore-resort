import type { ReactNode } from "react";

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
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl">{title}</h1>
      <ul className="mt-6 list-disc space-y-3 pl-5 text-muted-foreground">
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      {children}
    </main>
  );
}
