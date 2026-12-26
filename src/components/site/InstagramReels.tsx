import { useEffect } from "react";
import { Instagram, ArrowUpRight } from "lucide-react";
import { REELS } from "@/lib/enquiry-catalog";
import { BUSINESS } from "@/lib/resort-data";
export function InstagramReels() {
  useEffect(() => {
    const processEmbeds = () => {
      const instagram = (window as Window & { instgrm?: { Embeds: { process: () => void } } })
        .instgrm;
      instagram?.Embeds.process();
    };
    const existing = document.querySelector("script[data-instagram-embeds]");
    if (existing) processEmbeds();
    else {
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.instagram.com/embed.js";
      script.dataset["instagramEmbeds"] = "true";
      script.onload = processEmbeds;
      document.body.appendChild(script);
    }
  }, []);
  return (
    <section
      id="reels"
      className="mx-auto max-w-[1400px] px-4 pt-16 sm:px-6"
      aria-labelledby="reels-h"
    >
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="eyebrow text-lagoon-deep">SEASHORE ON INSTAGRAM</p>
          <h2 id="reels-h" className="mt-3 font-display display-tight text-4xl sm:text-5xl">
            Real island
            <br />
            moments.
          </h2>
        </div>
        <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" className="social-link">
          <Instagram className="size-4" />
          Follow {BUSINESS.handle}
          <ArrowUpRight className="size-4" />
        </a>
      </div>
      <p className="mt-5 max-w-2xl text-sm text-muted-foreground">
        Five reels from the resort’s Instagram.
      </p>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {REELS.map((r, i) => (
          <article
            key={r.id}
            className="mx-auto w-full max-w-[360px] reel-card rounded-2xl border border-border bg-card p-6"
          >
            <blockquote
              className="instagram-media"
              data-instgrm-permalink={r.url}
              data-instgrm-version="14"
              style={{ margin: 0, width: "100%" }}
            >
              <a href={r.url} target="_blank" rel="noreferrer">
                Watch “{r.title}” on Instagram
              </a>
            </blockquote>
            <time
              dateTime={r.iso}
              className="mt-8 block text-xs font-semibold tracking-wider text-lagoon-deep"
            >
              {r.date}
            </time>
            <h3 className="mt-2 font-display text-lg">{r.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{r.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
