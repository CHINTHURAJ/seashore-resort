<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Media lives in `public/` (`public/images/{resort,location,dining,brand}/`, `public/videos/`) and is referenced by root-relative paths. No `src/assets` imports or `.asset.json` pointers. Why: owner deploys the repo to Vercel unchanged.
- No backend, database, sign-in or payments; enquiries go out through WhatsApp links. Stays come from `SEED_PACKAGES` in src/lib/resort-data.ts. Why: owner's requirement.
- Animation uses `motion/react` only (no GSAP, ScrollTrigger, Lenis, AOS, Anime.js). Why: owner's requirement.
- `nitro.preset: "vercel"` in vite.config.ts applies only outside Lovable; root `vercel.json` keeps the owner's SPA rewrite. Why: same repo serves Lovable preview and Vercel production.
- Pricing logic lives only in src/lib/pricing.ts (tested in src/test/pricing.test.ts).
- Client UI state is one zustand store, persisted with skipHydration and rehydrated in useEffect. Why: avoids hydration mismatch.
- Shared nav, footer and enquiry drawer live in the root SiteFrame; pages render content only.
- Frosted surfaces use the `glass` / `glass-dark` utilities in src/styles.css over the `ocean-bg` page background; don't hand-roll backdrop blur per component.
- The home page shows a short gallery preview (`HOME_GALLERY_IDS`); the full set is on /gallery.
