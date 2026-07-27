# Oasis Technical Institute — Design System

**Status:** locked. This file is the source of truth for the site's visual system.
Any new page defers to it. Hallmark's usual per-page diversification rule is
**inverted** here: pages share this system rather than differing from each other.

Produced by Hallmark v1.1.0 · genre **atmospheric** · theme **custom dual-accent**.

---

## 1. Principle

Two industries, one institute. The design carries that duality literally: a **gold**
accent for the aviation wing, a **water-blue** accent for the trades wing, both sitting
on one deep campus-navy paper. Pages inherit whichever accent their subject belongs to
by adding `.wing-gold`, `.wing-water` or `.wing-ice` — never by hard-coding a colour.

The tone is cinematic and aspirational but never boastful. Every number on the site is
either sourced from the institute's planning documents or labelled as a projection.
**Do not invent metrics, testimonials, logos or graduate counts.** The institute is
pre-launch; the site says so.

---

## 2. Tokens

All tokens live in [`tokens.css`](tokens.css) and are the only permitted source of
colour, type, spacing and motion values. **Never inline an OKLCH, hex or `rgb()` value,
and never write a bare `font-family` that bypasses `--font-*`.** If a value is needed
that does not exist, add it to `tokens.css` as a named token first.

### Colour

| Token | Value | Role |
| --- | --- | --- |
| `--color-paper` | `oklch(21% 0.03 250)` | Deep campus navy — page ground |
| `--color-paper-2` | `oklch(25% 0.035 250)` | Raised surfaces, cards, tiles |
| `--color-paper-3` | `oklch(30% 0.04 249)` | Track/well backgrounds |
| `--color-ink` | `oklch(96.5% 0.008 90)` | Warm cream — primary text |
| `--color-ink-soft` | `oklch(80% 0.02 245)` | Body copy, secondary text |
| `--color-ink-faint` | `oklch(60% 0.025 245)` | Labels, captions, legal |
| `--color-gold` | `oklch(74% 0.09 80)` | **Aviation wing accent** |
| `--color-water` | `oklch(70% 0.13 230)` | **Trades wing accent** |
| `--color-ice` | `oklch(85% 0.045 250)` | Capstone / ownership / neutral third |
| `--color-line` | `oklch(38% 0.03 249 / 0.55)` | Hairline rules and borders |
| `--color-focus` | `oklch(80% 0.10 80)` | Focus ring — never animated |
| `--color-scrim` | `oklch(16% 0.025 250 / 0.74)` | Frosted nav backdrop |

`--color-accent` / `--color-accent-deep` are **aliases**, flipped per section by the
wing classes. Components must reference the alias, not the wing colour directly.

### Type — 2 + 1 discipline

- **Display:** `Bricolage Grotesque` (600, 700) — all headings, always **roman**.
- **Body:** `Instrument Sans` (400, 500, 600) — running copy.
- **Mono:** `JetBrains Mono` (400, 500) — eyebrows, labels, captions, legal, table heads.

**Italic headers are banned.** Emphasis in headings comes from weight, accent colour or
a drawn rule. Italic survives only as body-copy emphasis.

Scale: `--text-display` → `--text-xs`, all `clamp()`-based above `--text-xl`. Hero
headlines stay ≤ 7 words / ≤ 50 chars where possible; longer copy steps down a rung.

### Space, motion, shape

- 4-pt scale: `--space-2xs` (0.25rem) → `--space-4xl` (10rem). Major section gaps use
  `--space-3xl`.
- Easings: `--ease-out`, `--ease-in`, `--ease-in-out` only. Never the browser `ease`,
  never bounce or overshoot on UI state.
- Durations: `--dur-fast` 160ms, `--dur-med` 320ms, `--dur-slow` 640ms.
- Radius: `--radius-sm` 4px, `--radius-md` 10px, `--radius-lg` 20px, `--radius-pill`.
- Animate `transform` and `opacity` only. Every page honours
  `prefers-reduced-motion: reduce`.

---

## 3. Chrome

Two navigation systems, deliberately:

| Surface | Nav | Footer |
| --- | --- | --- |
| `index.html` (scroll film) | Film topbar + floating ground chip (`.gnav`) | Ft5 Statement |
| `gallery.html` | Existing chip nav (`.nav`) | Local statement footer |
| All seven inner pages | **N1b** canonical three-section (`.snav`) | **Ft1** mast-headed (`.sfoot`) |
| `about.html` | N1b | **Ft6** letter-close (`.lfoot`) — the Letter macrostructure requires it |

Shared chrome lives in [`css/site.css`](css/site.css) and [`js/site-nav.js`](js/site-nav.js).
The N1b bar frosts on scroll past 8px and collapses to a real disclosure button below
1000px with `aria-expanded`, Escape-to-close and focus return.

**Do not touch `index.html`'s scroll film**, its `mountScrollWorld` config, its stills,
its `assets/vid/*.mp4` legs, or `js/scrub-engine.js`. The film is the site's signature
and is considered frozen.

*Film revision, 2026-07-27.* The desktop legs were re-shot from tabletop tilt-shift
miniature to **full-scale cinematic realism** — same 7 beats, same section copy, same
`mountScrollWorld` config, same engine. Only `assets/vid/leg_1..7.mp4` and
`assets/still_1..7.webp` changed. The gold → water palette pivot now lands visually at
leg 4 (aviation ramp → drilling yard), matching the wing accents. Pipeline:
`kling3_0_turbo` draft → `kling3_0` master (10s/leg) → Bytedance 4K upscale → downsample
to 1080p at `crf 24 / veryslow` (measured against this footage, not assumed — see the
header comment in `work/finalize.sh`). All 6 internal seams verified frame-locked both
before and after upscaling. **The mobile `leg_*.m.mp4` legs are still the old miniature
style** and remain to be re-shot; until then the site mixes styles across breakpoints.
Previous assets are preserved in `work/old_miniature_assets/`.

---

## 4. Page macrostructures

Each page has its own structural fingerprint. Reusing one of these for a *new* page is
a regression — pick an unused macrostructure instead.

| Page | Macrostructure | Signature element |
| --- | --- | --- |
| `index.html` | Scroll-film spine + long-document sections | 7-leg continuous camera |
| `program.html` | 14 · Narrative Workflow | Phase spine with connector line |
| `aviation.html` | 15 · Split Studio | Alternating 7/5 diptychs |
| `trades.html` | 11 · Catalogue | 8-cell hairline grid of trades |
| `ownership.html` | 04 · Stat-Led | `$0.00` display numeral hero |
| `divisions.html` | 01 · Bento Grid | 7 irregular-span tiles |
| `admissions.html` | 06 · Conversational FAQ | `<details>` Q/A spine + S5 under-labels |
| `about.html` | 12 · Letter | First-person letter, typed signoff |
| `gallery.html` | Photographic grid | Existing lightbox grid |

Unused and available: Long Document, Marquee Hero, Workbench, Manifesto, Quote-Led,
Specimen, Index-First, Feature Stack, Map/Diagram, Ecosystem Index.

---

## 5. Voice

- **Verbs, not nouns.** "Start an application", not "Get started".
- **Second person, plainly.** "You vest." "You don't advance on time served."
- **Concede what is unproven.** The FAQ answers "Is the school accredited yet?" with
  "Honestly: not yet." That candour is the brand.
- **Section eyebrows** (`.eyebrow`, mono caps) are the established system voice, carried
  over from `index.html`. Use them sparingly — not on every section. Tags always stack
  **above** their heading in the same column; the tag-left / heading-right split is banned.
- **One button per closing CTA strip.** The repetition across pages is the call to action.
- Every page with financial or credential claims carries a qualifying `.note` or a
  footer legal line. Keep them.

---

## 6. Non-negotiables

Verified on every page at 320 / 375 / 414 / 768 px:

1. No horizontal scroll; `overflow-x: clip` on `html` and `body` — never `hidden`.
2. No two-line clickable text — nav links, buttons, footer links, breadcrumbs.
3. Image-bearing grid tracks use `minmax(0, 1fr)`, never bare `1fr`.
4. Display headings carry `overflow-wrap: anywhere; min-width: 0`.
5. Multi-column sections collapse to one column on mobile.
6. Hit targets ≥ 44 × 44 px below 640px.
7. `:focus-visible` ring at ≥ 3:1 contrast, shown instantly — never transitioned.
8. Wide tables sit inside `.spec__scroll` (`overflow-x: auto`), so the page body never
   scrolls sideways.
9. `loading="lazy"` on below-fold images only — never on an LCP element.
10. No fake browser chrome, phone frames or mock IDE windows anywhere.

---

## 7. Known gaps

- **The application form has no backend.** `admissions.html` captures client-side and
  says so in its status line. Wire it to a CRM or mail endpoint before launch and replace
  the placeholder copy.
- **Contact details are not published.** The admissions contact block states this rather
  than inventing a phone number.
- **No real graduate outcomes exist yet.** There are no testimonials on this site on
  purpose. Add them only when they are real, with name, role and division.
- **Four contrast misses inside the scroll film.** Measured on `index.html`, all in
  DOM generated by `js/scrub-engine.js`, all below WCAG AA 4.5:1 for their size:
  the section tag chips (`Maintenance` 4.03, `Auto & diesel` 4.32, `No debt` 3.01 —
  they inherit each section's `accent` at small size) and the active route label
  (`.sw-nav__item.is-active`). **Left unfixed deliberately** — the film is frozen at
  the owner's instruction. Fixing it means raising the lightness of the per-section
  `accent` values passed to `mountScrollWorld`, or lifting the tag chips' own colour
  off the accent, inside the film's styling. Everything outside the film measures
  clean: 0 failures across 837 text nodes on the other eight pages.

### Verified (2026-07-25, Chrome, live server)

- Horizontal overflow at 320 / 375 / 414 / 768 / 1280 px: **none**, all 9 pages.
- Two-line clickable text at ≤ 768 px: **none**.
- Hit targets ≥ 44 px below 640 px: pass (`index.html` `.btn` was 43 px — fixed).
- Contrast: 12 of 13 token pairs pass on first measure; `--color-ink-faint` was
  raised 60% → 67% because it measured 4.05:1 on `--color-paper-2`, where captions
  sit inside cards. Now 5.93 / 5.34 / 4.57 across the three paper surfaces.
- Nav disclosure: `aria-expanded` toggles, `aria-controls` resolves, Escape closes
  and returns focus, mobile CTA appears, panel hidden at desktop.
- Frost-on-scroll: fires past 8 px, `blur(14px) saturate(1.3)`, nav pinned at top 0.
- Admissions form: idle → error → success states all reachable, `aria-live="polite"`.
- Internal links and asset references: 9 pages, **0 broken**, 0 failed requests.

---

## Exports

`tokens.css` at the project root is the canonical export and is imported by every page
before `css/site.css`. Page CSS references tokens by name only.

If Tailwind, DTCG `tokens.json` or shadcn/ui variables are needed later, generate them
from `tokens.css` — do not hand-maintain a second copy.
