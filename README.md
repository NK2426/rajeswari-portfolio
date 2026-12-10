# raji-portfolio

Personal portfolio for **Rajeswari Govindhan**: finance, project governance, analytics and people operations, tailored to an Associate Lead role in Sustainability (GBS, Bengaluru).

It's a static site in plain HTML, CSS and JavaScript, with no build step.

## Themes

The pill in the nav switches between five designs. The choice is remembered in `localStorage`.

| Theme | Feel |
|---|---|
| Hybrid (default) | Faint data-network background with the dashboard panels |
| Neural insight | Centred hero, glass cards, network background |
| Command center | PMO dashboard on a grid, crisp corners |
| Ask Raji | Chat-style dark theme with purple and teal accents |
| Data bloom | Light theme with a serif font and a sustainability feel |

Motion is deliberately restrained. Bars, the timeline and the counters animate once as they scroll into view, and the intro line types once. Visitors with *reduce motion* turned on in their OS see no animation.

## Before publishing: confirm with Raji

- Replace the `[Add: …]` placeholders in the case studies with real figures.
- Review the "Ask Raji" answers in `js/main.js` so they're in her own voice.
- The budget and fund charts are illustrative. Keep the "illustrative" labels unless they're replaced with real numbers.

## Run locally

```powershell
python -m http.server 8080
```

Then open http://localhost:8080.

## Deploy (GitHub Pages)

Push to `main` on the `nk2426` account, then go to **Settings → Pages → Deploy from branch → main / root**.
