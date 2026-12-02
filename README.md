# Suman's Academy — Learn AI • Create More

A real **Next.js (App Router)** project for Suman's Academy — the AI prompts
portfolio site. Frontend only, no backend yet. All prompts are the creator's
own text, loaded verbatim from their Notion Markdown export.

## What is inside

- **Home page** (`app/page.js`) — two-column hero, featured carousel, "Works with
  your favourite AI tools" marquee, swipeable Videos rail, filterable prompt
  cards, upcoming Mythology spotlight, About/welcome section, footer.
- **Prompt pages** (`app/prompt/[slug]/page.js`) — in-site pages at
  `/prompt/stickman`, `/prompt/toon`, `/prompt/motion`, `/prompt/mythology`.
  Each has the video (thumbnail + play button, tapping play loads the YouTube
  player in the same box), the full prompt rendered as formatted Markdown,
  Copy prompt and Download .md buttons, and related prompts. Get Prompt never
  redirects to Notion — there are no Notion links anywhere in the site.
- **Prompt text** (`content/prompts/*.md`) — copied **verbatim** from the
  Notion export. Do not retype them; if a prompt changes, replace the file.
  - `stickman.md` — Cinematic Stickman VS Comparison Animation System (1,029 lines)
  - `motion.md` — Viral Motion Explanation Video Prompts (165 lines; its example
    image is in `public/motion-example.png`, the only thing rewritten at load time
    is the image path)
  - `mythology-story-generator.md` + `mythology-2d-animation-generator.md` —
    the two sub-prompts of "2d Animation Mythological video", combined on the
    Mythology page under a short "video coming soon" intro header.
  - The **3D Toon** page (`/prompt/toon`) uses the same Stickman file, because
    that is the Notion link supplied for that video.
- **Brand** — gold `#EAB308` / `#FFC91A` and black, from the logo in
  `public/logo.png`, with a dark/light toggle.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

## Build it (production)

```bash
npm run build
npm start
```

`npm start` serves the production build at http://localhost:3000.

## Deploy on Vercel (free)

1. Push this folder to GitHub (or GitLab / Bitbucket).
2. In Vercel, click **Add New → Project** and import that repository.
3. Framework preset: **Next.js** (Vercel detects it automatically).
4. No environment variables are needed.
5. Click **Deploy**.

That is it — Vercel builds (`npm run build`) and hosts the site. Every push
to the repository redeploys automatically.

Other static-friendly hosts work too, but Vercel is the natural home for a
Next.js project.

## Project structure

```
app/
  layout.js            Site shell, metadata, dark-mode script, header + footer
  page.js              Home page
  globals.css          Tailwind + Markdown article styles + marquee
  prompt/[slug]/page.js  Prompt detail pages (static, one per slug)
components/
  Header.js  Footer.js  ThemeToggle.js  VideoPlayer.js  CopyButtons.js
  FeaturedCarousel.js  VideosRail.js  PromptFilter.js
lib/
  prompts.js           Prompt data + verbatim Markdown loading (build time)
content/prompts/       The exact prompt Markdown files (source of truth)
public/
  logo.png             Suman's Academy logo
  motion-example.png   Example image from the Viral Motion prompt
```

## What is NOT here yet

No backend — no Express server, no MongoDB, no admin panel. Prompts are
static files in `content/prompts/`, which is exactly right for this first
deploy. The backend can be added later without changing these pages.
