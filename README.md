# Seashore Resort Website

clone seashore-resort-final-v8.zip Act as a Staff Frontend Architect, DevOps Engineer, Principal UX/UI Designer, Technical SEO Specialist, and QA Lead. Clone and upgrade the `seashore-resort-final-v8.zip` React + Vite + TypeScript + Tailwind CSS + shadcn/ui repository for production hosting on **Vercel** mapped to GoDaddy domain **https://seashorebeachresort.in/**.
current clone [ https://seashore-island-retreat.vercel.app/ ]
## 1. Non-Negotiable Architecture & Media Rules
- Preserve the existing React + Vite + TypeScript + shadcn/ui stack and `motion/react` animations (no GSAP, ScrollTrigger, Lenis, AOS, or Anime.js; no backend, database, or payment gateway).
- **Root-relative public media only:** Store all images, posters, videos, and icons under `public/` (`public/images/resort/`, `public/images/location/`, `public/images/dining/`, `public/images/brand/`, `public/videos/`) and reference them with root-relative paths like `/images/resort/...` or `/videos/...`. Remove/replace any `src/assets/` or `.asset.json` metadata imports.
- **SPA routing on Vercel:** Ensure root `vercel.json` contains:
  ```json
  {
    "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
  }
  ```

make it better here [Seashore+Ultramodern+Website (6).tar.gz] not the colour components comments that can improve site. the gallery section is big landing page no need show all there. Check full site UI UX you can improve all component. add Guest reviews from Seashore+Ultramodern+Website (6).tar.gz . UI can improve frosted glass

Attached files:
- seashore-resort-final-v8.zip — the existing project to clone (source code, public media, vercel.json, tests).
- Seashore+Ultramodern+Website (6).tar.gz — design reference (App.tsx, index.css, assets) to take component/layout improvements and the Guest reviews from (not its colours).
- Seashore-Beach-Resort-audit prompt..text — the user's pre-deployment audit, Vercel routing and SEO hardening directive (project variables, business facts, rules).
- screencapture-meta-ai_UI-suggetion.png / .webp — UI suggestion screenshot.
- screencapture-seashore-island-retreat-vercel-(app-seashore-resort-final-v8.zip).webp — screenshot of the current live site.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b679c92c-69e1-4e27-8814-624dbe549e2a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
