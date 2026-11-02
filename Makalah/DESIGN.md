# Makalahin — Design System

Single source of truth for the landing page. Tokens live in `tailwind.config.ts`; primitives in `app/globals.css`.

---

## 1. Visual world

**Philosophy:** Tangible Academic Craft. The page is a printed academic document resting on a lit study desk, addressed to a faculty committee. Modern skeuomorphism, not nostalgia: paper depth, key-cap buttons, top-left light source.

**Mode:** Persuade (marketing surface). **Dial:** ENERGY 2 / RHYTHM 3 / MOTION 2 — calm surface, section composition changes on purpose, motion arrives once per section.

Rules that follow from the metaphor:

- Four brand hues only (dark teal family). Saturated teal is for action and numerals, never for large surfaces.
- White page, deep-teal ink. Every shadow is tinted navy-teal (`rgba(1,45,64,…)`), never grey.
- One light source: top-left. Highlights sit on top edges, shadows fall bottom-right.
- One illustration, in the hero only: flat vector line art, teal on transparent, no background plate or tinted card behind it. No gradient mesh, no grid or dot background, no glow — the single exception is the hero desk wash (`.hero-wash`, §5), which is section light, not a background for the drawing.
- Hairline rules (1px, `ink-200`) separate blocks inside a section. Sections are separated by `.seam` (see §6), never by a border or a hard tint step.
- Motion is a *settling* motion: things arrive from slightly below and stop. Nothing floats or loops except the caret, because the product writes.

**Why these decisions** (one line each, R-31):

- Hero is a statement column beside one flat illustration, placed on the same paper surface as the copy so the two read as one object: the copy is the argument, the drawing is the deliverable being handed over.
- The illustration keeps a transparent background and is never dropped into a card, a tinted panel, or a framed plate: a plated illustration would invent a second surface the world does not have.
- No kicker above the h1: the heading carries its own weight, and a label pill above a headline is a ban, not a style.
- The hero closes on a colophon (template source, output file, price) laid out as title-page metadata rows, not a three-up stat band: the product has no usage numbers yet, so it shows only claims it can prove.
- `#tentang` opens with a dark statement panel beside the problem list: the darkest surface marks the company's position, and asymmetry keeps the section from reading as a card grid.
- Section composition deliberately varies: statement + illustration (hero), panel + list (tentang), sticky heading + numbered rows (cara kerja), lead block + stacked list (kapabilitas), sticky stage + crossfade panels (template), statement + checklist (biaya), split accordion (tanya), dark banner (penutup).
- Section tints stay inside the four brand hues (`ink-50`, `sky`, `white`) so grouping is visible without striped alternation.
- Radius is small and varied by role (4/6/8/12/16/24): pill-everything flattens hierarchy and reads as generic.

---

## 2. Color

Semantic tokens first; never author a hex inside a component.

| Token | Hex | Role |
| --- | --- | --- |
| `primary` (navy) | `#012d40` | Headings, statement panel, footer |
| `secondary` (blue) | `#097098` | Action, focus ring, links, icon accents |
| `tertiary` (teal) | `#055a7b` | Button face base, pressed depth |
| `neutral` (sky) | `#e4f4fe` | Tinted surfaces, selection |
| `surface` | `#f9fcfe` | Page, cards, paper sheets |
| `on-tertiary` | `#f9fcfe` | Text on action surfaces |

Derived scales:

- `primary-50 #eff8fc` · `100 #d9edf6` · `200 #b2dbea` · `300 #7cc0d7` · `400 #3b9dc0` · `500 #097098` · `600 #076385` · `700 #04506b` · `800 #033d52` · `900 #012d40`
- `accent-50 #eef9fd` · `100 #e4f4fe` · `200 #c6e9f7` · `300 #8fd8ef` · `400 #4fbadd` · `500 #2a9cc0`

Neutrals are the `ink` scale (`50 #f7fbfc` → `900 #10222a`), teal-undertoned so they never fight the brand hues.

Semantic: `success 500/700`, `warning 500`, `error 500`. Used only inside mock UI, never as brand color.

### Contrast contract

- Body text on white: `ink-600 #3f565f` (7.9:1). Minimum allowed on white: `ink-500 #5f7883` (4.7:1).
- Secondary text on `ink-50`: `ink-600`. On navy: `white/75` or lighter.
- `ink-400 #93a7b0` never carries meaning; hairlines only.
- White on `cyan` (`#7fd3f0`) fails — forbidden. Button labels sit on the gradient's darkened mid stop (`#065f80`, 6.2:1).
- `primary-300 #7cc0d7` is used for large decorative numerals only (steps, problem order); every numeral is duplicated by the real `<ol>` order.
- `sky` is a surface, never a text color.

---

## 3. Typography

| Family | Var | Job |
| --- | --- | --- |
| Plus Jakarta Sans | `--font-jakarta` | `h1–h4`, buttons, wordmark |
| Inter | `--font-inter` | Body copy, UI labels, mock document text |
| Poppins | `--font-poppins` | Decorative numerals and `Rp0` |

Loaded via `next/font/google` with `display: swap`. Jakarta Sans for headings because it is a humanist grotesque with a scholarly calm; Inter for body because it holds 14–16px UI text; Poppins only for numerals, where its geometric bowls read as typeset figures.

The mock document is the one exception: it is set in Times New Roman with a hanging indent, because that is the typeface campus templates enforce. Zero extra bytes, and it makes the preview read as the deliverable rather than a stylised sketch of one.

### Scale

| Token | Size / line-height | Tracking | Weight |
| --- | --- | --- | --- |
| `display` | 72 / 1.1 | −0.02em | 800 |
| `display-lg` | 56 / 1.15 | −0.02em | 800 |
| `heading-xl` | 48 / 1.2 | −0.015em | 700 |
| `heading-lg` | 36 / 1.25 | −0.01em | 700 |
| `heading-md` | 28 / 1.3 | −0.005em | 700 |
| `heading-sm` | 22 / 1.35 | 0 | 600 |
| `body-xl` | 20 / 1.6 | 0 | 400 |
| `body-lg` | 18 / 1.65 | 0 | 400 |
| `body-md` | 16 / 1.6 | 0 | 400 |
| `body-sm` | 14 / 1.5 | +0.005em | 400 |
| `caption` | 12 / 1.5 | +0.01em | 500 |

Section headings are clamped by eye: `text-heading-lg` → `md:text-[2.75rem]`. Display tracking floor is −0.04em. Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`, measure capped at 70ch.

Uppercase tracking is reserved for micro-labels inside mock documents (`.14em`, 10–11px). It is never used as a kicker above a section heading.

---

## 4. Space, layout, breakpoints

4px grid. Allowed steps: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 128.

- Container: `max-width 1200px`, centered, padding 24px (≥1024px: 32px).
- Section rhythm: `py-20` mobile → `py-32` desktop (≥120px), always separated by a 1px `ink-200` rule.
- Grid gaps: 16/24/32. Never 20 or 36.
- Prose measure 70ch (720px reading width); workspace/dashboard blocks may reach the 1200px container.

| Breakpoint | Width | Layout shift |
| --- | --- | --- |
| (base) | < 640 | single column, stacked CTAs, mobile menu |
| `sm` | 640 | 2-up small blocks, numeral rails |
| `md` | 768 | 2-col split begins, fact band goes 3-up |
| `lg` | 1024 | sticky heading/stage engages, 2-col sections |
| `xl` | 1280 | container caps at 1200 |

---

## 5. Radius & elevation

| Token | Value | Use |
| --- | --- | --- |
| `sm` | 4px | checkboxes, tags |
| `md` | 6px | inputs, logo mark |
| `lg` | 8px | buttons (key-cap override: 10px) |
| `xl` | 12px | cards, panels |
| `2xl` | 16px | hero frame, statement panel, banner |
| `3xl` | 24px | sheets |

Five elevation tiers, all lit from the top-left:

| Tier | Surface | Shadow |
| --- | --- | --- |
| 0 Desk | page (`surface`, faint teal wash) | none |
| 1 Paper | cards (`.e1`) | `0 1px 2px rgba(1,45,64,.05), 0 4px 10px -4px rgba(1,45,64,.1)` + 1px `ink-200` |
| 2 Raised tool | controls, scrollytelling panel (`.e2`) | `inset 0 1px 0 rgba(255,255,255,.8)` + `0 1px 2px rgba(1,45,64,.06), 0 6px 14px -6px rgba(1,45,64,.14)` |
| 3 Hover | same as tier 2 (`.e3`) | `lg`, `translateY(-2px)` or `scale(1.015)`, 300ms `power2.out` |
| 4 Overlay | modals | 48px blur + `.e3` — **not implemented**: no overlay exists yet |

Elevation is declared once: either a 1px border or a shadow, never both as the same emphasis. Cards use `xl`; a panel inside a card drops to `md`. Never two `xl` shadows nested.

---

## 6. Components

### Button (`components/Button3D.tsx`)

Two variants, both key-caps.

- `.skeu` — primary. `#08708f → #065f80 → #044b64` vertical gradient, `on-tertiary` text, 10px radius, inset top highlight, inset bottom shade, 4px hard drop shadow that shrinks to 2px on `:active` while the face moves down 3px. The extra rounding vs the 8px token is deliberate: a key-cap needs it to read as pressable.
- `.skeu-quiet` — secondary. White→`ink-50` face, `primary-700` text, 3px hard shadow.
- Focus: global `:focus-visible` ring, 2px `secondary`, 3px offset.
- Minimum hit area 44×44px, enforced by padding.
- No transition longer than 300ms; press feedback is immediate.

### Rule (hairline)

`border-ink-200` 1px. It divides blocks inside a section. Lists use `border-t` on the first item and `border-b` on the rest, never a wrapper card.

### Seam (`.seam`)

Section boundary. A 1px `ink-200` hairline plus an 18px gradient falling from `rgba(1,45,64,0.055)` to transparent, drawn as `::after` on the section, pointer-events none. It reads as the shadow a sheet casts on the sheet beneath it, so consecutive sections separate tonally instead of by stripe. Applied to every landing section except the hero; never combined with `border-t`.

### Hero wash (`.hero-wash`)

Soft light pooling on the desk behind the hero: `radial-gradient(circle at top center, rgba(9,112,152,0.13), transparent 72%)`, absolutely positioned `inset:0` at `z-index:-1` inside a `relative isolate` section, `pointer-events:none`. This is a deliberate, single exception to "no glow" (§2): it is light falling on paper, not decoration on the object, so it never sits behind the illustration as a plate — the section is the surface, the wash is the lamp. Hero only; one per page.

### Statement panel

`bg-navy` + `rounded-2xl`, no shadow, white text, `white/75` for secondary. One per page (`#tentang`), sticky on `lg`.

### Paper (`.paper`)

`surface` sheet, `ink-200` hairline, inset top highlight plus one navy-tinted cast shadow. Used for the scrollytelling panels. One object per panel: depth comes from the cast shadow and the printed furniture, not from stacked decoration.

### Glass

Not part of this world. Translucency is limited to the scrolled navbar's `bg-white/85` + `backdrop-blur-md`; nothing else blurs.

### Navbar

Fixed, 64px (72px on `md`). Transparent over the hero; on scroll gains `bg-white/85` + hairline + blur. Active link is marked by a 2px navy underline plus weight, not a pill. Mobile: white sheet under the bar with hairline-separated rows, focus moved to the first link, `Esc` closes, page scroll locked.

---

## 7. Motion

| Token | Value |
| --- | --- |
| `fast` | 150ms |
| `normal` | 200ms |
| `slow` | 300ms |
| easing `token` | `cubic-bezier(0.4, 0, 0.2, 1)` |
| easing `bounce` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |

Principles:

1. **Entrance must not depend on JS.** Hero uses pure CSS: `.rise` (800ms, `cubic-bezier(0.16,1,0.3,1)`) staggered by `animationDelay` across h1 → body → illustration → actions → colophon (0/90/120/170/240ms). The illustration settles in the same ripple as the copy because it is one object with it, not a plate dropped in.
2. One authored moment per section; no identical entrance on every section. Below the fold, `Reveal` runs `gsap.fromTo` with `immediateRender: false` so SSR output keeps content for full-page captures. Cards pass `tilt` and settle from `rotateX 2deg` to 0 on a 900px perspective; text blocks rise untilted.
3. Elevation ladder `.e1`–`.e3` (see §5) is the only shadow vocabulary; hover lifts one level over `300ms power2.out`, never scales the layout box.
4. Scrollytelling: three panels crossfade over one sticky stage; the stage label names the step so inactive panels are never dimmed into illegibility.
5. `prefers-reduced-motion: reduce` disables Lenis, drops animation/transition to ~0, and leaves every element at final state. The hero caret stops blinking and the scroll-progress bar is hidden, so it never shows a false reading.
6. Page progress is CSS-only: a 2px `scroll-progress` bar on the navbar's bottom edge driven by `animation-timeline: scroll(root block)`. No rAF loop, no scroll listener.
7. Only one looping animation exists: the caret blink in the h1, because the product writes.
8. No motion may cause layout shift, and no interaction feedback exceeds 800ms.

---

## 8. Content rules

- No statistics, testimonials, campus logos, or user counts until real ones exist.
- Every number on the page is a product fact: `Rp0`, margin `4-4-3-3`, `spasi 1,5`, APA 7.
- Mock documents are labelled "Contoh tampilan, bukan dokumen nyata."
- Navigation only points at sections that exist on this page.
- No generic filler copy and no stock media: if it is not true, it is not on the page.

---

## 9. Accessibility

- `lang="id"`, one `h1`, no skipped heading levels.
- Skip link to `#konten`, visible on focus.
- All interactive elements reachable by keyboard with a visible focus ring and ≥44px hit area.
- Decorative iconography `aria-hidden`; Phosphor icons always `weight="bold"`.
- Mock document UI is presentational: no form controls that pretend to be real.
- Accordion uses `aria-expanded` + `aria-controls`; the mobile menu traps focus order and closes on `Esc`.
- No color-only state signalling. Contrast checked against the full gradient area, not one point.
