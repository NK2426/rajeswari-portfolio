# raji-portfolio

Personal portfolio for **Rajeswari Govindhan**: finance, project governance, analytics and people operations, tailored to an Associate Lead role in Sustainability (GBS, Bengaluru).

Built with Next.js (App Router), TypeScript and Framer Motion, using the "Neural insight" design. It's exported as a static site for GitHub Pages.

## Motion

- Interactive neural-network background whose links reach toward the cursor
- Masked word-by-word heading reveals and a cycling typed line
- Tilt cards with a pointer spotlight, magnetic buttons and a cursor glow
- Count-up KPIs, growing budget and timeline bars, and a scroll-linked experience rail
- Competency marquee that speeds up and skews with scroll velocity
- Scroll progress bar, auto-hiding nav with active-section pill, and a streaming "Ask Raji" chat

Visitors who have *reduce motion* turned on in their OS get a static version.

## Develop

```powershell
npm install
npm run dev        # http://localhost:3100
npm run build      # static output in /out
```

All copy lives in `lib/content.ts`.

## Before publishing: confirm with Raji

- Replace the `[Add: …]` placeholders in the case studies with real figures.
- Review the "Ask Raji" answers (`QA` in `lib/content.ts`) so they're in her own voice.
- The budget and fund charts are illustrative. Keep the "illustrative" labels unless they're replaced with real numbers.

## Deploy

`.github/workflows/deploy.yml` builds and publishes on every push to `main`.
One-time setup: in the GitHub repo go to **Settings → Pages → Source: GitHub Actions**.
The site will then be at `https://nk2426.github.io/raji-portfolio/`.
