# raji-portfolio

Personal portfolio for **Rajeswari Govindhan**: finance, project governance, analytics and people operations, tailored to an Associate Lead role in Sustainability (GBS, Bengaluru).

Built with Next.js (App Router), TypeScript and Framer Motion, using the "Neural insight" design. It's exported as a static site for GitHub Pages.

## Motion

- Interactive neural-network background whose links reach toward the cursor (kept from the mockup)
- Hero skills network made of particles (the RG monogram effect): they fly in, form the Finance, Governance and Analytics clusters, drift, and scatter from the mouse; plus travelling pulses, hover focus and a rotating achievements ticker
- Headings that decode from random characters, and a cycling typed line
- Cards with a scan line on reveal and a tracing border on hover
- Odometer KPIs, a sticky "My path" story, a two-sided timeline that draws itself, and stacking case-study cards
- Growing budget and fund bars, and a connected 30-60-90 plan
- Section dots on the right, and a streaming "Ask Raji" chat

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

Netlify: `netlify.toml` builds and publishes `out/` (live at https://rajeswari-govindan-portfolio.netlify.app).

GitHub Pages (optional): `.github/workflows/deploy.yml` builds and publishes on every push to `main`.
One-time setup: in the GitHub repo go to **Settings → Pages → Source: GitHub Actions**.
The site will then be at `https://nk2426.github.io/rajeswari-portfolio/`.
