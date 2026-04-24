# Datashark

Marketing site for Datashark — an AI automation agency.

## Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Zero external dependencies beyond Next + React** (all animation done with native React + SVG — no Framer Motion, no chart libraries)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel (5 minutes)

1. Push this folder to a GitHub repo (or run `npx vercel` directly from this folder)
2. Go to [vercel.com/new](https://vercel.com/new), import the repo
3. Accept all defaults — Vercel auto-detects Next.js
4. Click Deploy. Live in ~60 seconds.
5. In Vercel → Settings → Domains, add `datashark.ca`. Vercel gives you DNS records. Update them at your registrar.

## Project structure

```
app/
  layout.tsx        # Root layout, font loading, metadata
  page.tsx          # Homepage composition
  globals.css       # Design tokens + SVG styles
components/
  Nav.tsx
  Footer.tsx
  sections/
    Hero.tsx              # n8n-style workflow canvas
    ProofBar.tsx
    Services.tsx          # 4 expandable service cards
    ROICalculator.tsx     # Live terminal calculator
    AIDemo.tsx            # Email triage demo (scripted responses)
    CaseStudies.tsx       # 3 cases: scrubber + dashboard + timeline
    Process.tsx
    Integrations.tsx      # Tool constellation
    FAQ.tsx
    CTA.tsx
  ui/
    Container.tsx
    SectionLabel.tsx
    Buttons.tsx
    RevealObserver.tsx    # Scroll-triggered reveal
```

## Customization

### Replace placeholder numbers with your real ones
- **ProofBar.tsx** — `12,400+ hours automated`, `38 workflows`, `4.2× ROI`, `14d deploy`
- **CaseStudies.tsx** — all three case studies are placeholders. Replace:
  - The `CaseHead` `kpis` arrays (values + labels)
  - The `CaseQuote` `text` and `cite`
  - Any inline metrics (scrubber before/after rows, dashboard side stats, timeline steps)
- **Hero.tsx** — change `avg. deploy: 14d`, `typical ROI: 4.2×` line if needed

### Update contact
- **CTA.tsx** — change email `hello@datashark.ca` and `Book your audit` button href to your Calendly link
- **Nav.tsx** — same for `Book audit →` button

### Make the AI demo real (optional)
The `AIDemo.tsx` uses scripted responses keyed by input pattern. This is intentional — it's free, instant, and reliable. If you want real Claude API calls:
1. Create `app/api/triage/route.ts` as a Next.js Route Handler
2. POST the email to Anthropic's API (use your `ANTHROPIC_API_KEY` env var)
3. Parse the response and return structured JSON
4. Update `AIDemo.tsx` to fetch from `/api/triage` instead of using the `ANALYSES` object

You probably don't need this for v1. The scripted demo converts just as well.

## Known TODOs / Polish opportunities

- [ ] Add real case studies once you have consented clients
- [ ] Hook up Calendly embed in the CTA section
- [ ] Add OG image (1200×630 PNG with your brand)
- [ ] Favicon + apple-touch-icon
- [ ] Plausible or Vercel Analytics
- [ ] `/work` detail pages (optional)
- [ ] `/privacy` and `/terms` legal pages

## Design tokens

All in `app/globals.css` and `tailwind.config.ts`. Change `--accent` to any color and the whole site re-themes. Defaults:
- Base: `#0A0B0D`
- Accent: `#00E5FF` (cyan)
- Success: `#10D9A0` (green)
- Warning: `#F5A623` (amber)
- Danger: `#FF5862` (red)

## Ship checklist

- [ ] Replace all placeholder numbers with real ones
- [ ] Add real Calendly link
- [ ] Set up custom domain on Vercel
- [ ] Test on iPhone Safari, Android Chrome, desktop
- [ ] Lighthouse pass (should hit 95+ out of the box)
- [ ] Share with 3 non-technical people — if they can't tell you what Datashark does in 10 seconds, the copy needs work
