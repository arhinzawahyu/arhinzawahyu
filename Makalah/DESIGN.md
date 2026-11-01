# DESIGN.md — Makalahin

## THESIS
Academic writing tools in Indonesia are either Word templates or paywalled chatbot wrappers. Makalahin is a **desk**: an A4 sheet you assemble section by section, with PUEBI/EYD checking and national-standard margins already in the geometry. The sheet is the product; everything else is scaffolding around it.

## OWN-WORLD
Two worlds, one codebase. The app keeps the ink/mint world; the landing runs a scoped sub-world.

**App world** (`.dashboard`, `components/auth.tsx`, `components/toast.tsx` — everywhere outside `.lp`):

| Token | Hex | Role |
| --- | --- | --- |
| canvas | `#FFFFFF` | page, sheet |
| ice | `#E3F6F5` | inert surfaces |
| mint | `#BAE8E8` | borders, accents, progress |
| ink | `#272343` | text, primary buttons |

**Landing world** (scoped by the `.lp` class on `app/page.tsx`; overrides `--color-ink/ice/mint/line` and adds `--color-brand/navy/surface/slate`):

| Token | Hex | Role |
| --- | --- | --- |
| brand | `#0062FF` | primary CTA, active rail, links |
| navy | `#051E57` | headings |
| surface | `#F7F9FC` | pale hero band, active stage block |
| slate | `#5B6B8C` | body copy, meta |
| line | `#DBE3F3` | hairlines, card borders |

Materials — no blur anywhere (`backdrop-filter` was removed; it read as heavy):
- **Hairline cards** — white, `1px` line border, `16px` radius, `0 18px 40px -28px rgba(5,30,87,.28)`. Landing and app panels.
- **3D skeuomorphic buttons** — app only, `0 4px 0` ink/mint edge. Hover lifts, active presses flat. Landing CTAs use flat `.btn-brand` (brand fill, no edge).
- **Chips** — `.chip`: pale surface, line border, full radius, mono uppercase 11px.

Landing grammar (Paperpal-derived): 600-weight headings, `-0.02em` tracking, rounded chips above each section, generous gutters (`max-w-[1240px] px-5`), metric strips with vertical dividers, `TERMS`/`INCLUDED` mono rows in cards.

Type: Plus Jakarta Sans 500/700/800 for everything human, JetBrains Mono 500 for labels, folios, PUEBI findings, and numeric chrome. Icons RemixIcon. Motion: Lenis scroll + GSAP ScrollTrigger on the landing; CSS transitions only inside the app. The hero carries one pointer accent, `components/ui/hero-designali.tsx`: a 24-trail ink ribbon in brand hue that fades out behind the copy, tying cursor motion to the sheet as object.

## STORY
Landing = one scrollytelling argument:
1. Hero: the sheet, half-built, tilted.
2. `cara-kerja`: sticky sheet assembling as you scroll — cover → BAB I → sitasi → Daftar Pustaka.
3. `format`: margin/typography proof (4 cm atas, 4 cm kiri, 3 cm kanan/bawah; 12pt; spasi 1,5).
4. Pricing: one honest tariff (`Rp 29.000/bulan`) plus a Kampus band. No free tier. Note: *harga rencana — penagihan belum aktif di versi ini*.
5. Footer.

App = dashboard (list, quota, search) → 5-step builder (Identitas → BAB I–III → Pustaka) → live A4 preview → PDF.

## FIRST VIEWPORT
Desktop 1440: solid white rounded-xl navbar (landing sub-world), navy 600-weight headline, brand CTA + ghost secondary, and the A4 sheet in a white hairline card on the right. Mobile: nav collapses to mark + CTA; sheet drops below the copy.

Mobile 390: nav collapses to mark + CTA; sheet drops below the copy at full width. Body text on the miniature sheet renders ~7.7px — accepted as an honest miniature, not a bug. Real reading size appears in the builder preview (~14px at 700px width) and in the PDF.

## FORM / seed
- `.sheet` is a container-query context; all page geometry is `cqw` so one stylesheet serves preview and print. Scale truth: `1pt ≈ 0.1683cqw`; A4 12pt body = `2.02cqw`; padding `19.05 / 14.29 / 14.29 / 19.05cqw`.
- `.sheet-body` is the true print scale; cover uses rescaled inline sizes so it reads at both sizes.
- Fonts and colors come from CSS custom properties in `app/globals.css`; nothing hardcodes a hex twice.
- Toasts are solid white panels, top-right (`fixed right-4 top-28`), never `alert()`. Dialogs are `<dialog>` + `.panel`.
- Reduced-motion disables Lenis, ScrollTrigger, and the hero pointer trail.

## FINISH
Shipped only when all hold:
- `npx tsc --noEmit` clean, `next build` green.
- `node --no-warnings scripts/check.mjs` → PUEBI findings, APA ordering, `%PDF-` header, ≥3 pages, A4 box `595.28×841.89`.
- `node scripts/shoot.mjs` green: register → create → generate → plant PUEBI error → cite → export, `errors: []`.
- Screenshots at 1440 and 390 reviewed for both landing and app; no CTA covered, no clipped toast, no dev-only artifacts.
- Every interactive control reachable by keyboard with a visible focus ring; contrast ≥ 4.5:1 for body text on ice.
