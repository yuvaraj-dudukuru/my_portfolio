# Design System Master File — My Portfolio

> **LOGIC:** When building a specific page, first check `design-system/my-portfolio/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file. If not, follow this file.

**Project:** Yuvaraj Dudukuru — AI & Data Science Engineer portfolio
**Stack:** React 18 + Vite + Tailwind 3 (tokens via CSS custom properties), lucide-react icons
**Source of truth in code:** `src/index.css` (tokens, components), `tailwind.config.js` (scale)
**Generated with:** `ui-ux-pro-max` — `search.py "developer portfolio AI engineer data science technical brutalist dark" --design-system --persist -p "My Portfolio"`, then reconciled with the shipped system (see *Generator deltas*).

---

## 1. Style: Neo-brutalist, dark-first

| Property | Rule |
|---|---|
| Edges | 2px solid structural borders (`border-hard`); 1px low-alpha dividers (`border-line`) |
| Radius | **0 everywhere.** All `rounded-*` utilities resolve to 0 in `tailwind.config.js` |
| Depth | Hard offset shadows only (`shadow-nb*`): no blur, no spread, no alpha |
| Shadow semantics | **A shadow means "this does something".** Read-only blocks use `.card` (no shadow); actionable blocks use `.card-interactive` / buttons |
| Theme | Dark is the default brand; light is a first-class, user-chosen alternate (`yd-theme` in localStorage) |
| Texture | `.grid-field` (masked grid) for the hero, `.blueprint-surface` (dot grid) for architecture diagrams |

## 2. Color tokens

All UI colour resolves through `--c-*` variables (`rgb(var(--c-x) / <alpha>)`). Never hard-code hex in components.

| Token | Dark | Light | Use |
|---|---|---|---|
| `bg` | #0A0A0A | #FFFFFF | Page |
| `bg-subtle` | #121212 | #F5F5F3 | Recessed panels |
| `surface` / `surface-hover` | #141414 / #1E1E1E | #FFFFFF / #F5F5F3 | Cards |
| `ink` | #FFFFFF | #000000 | Primary text, borders, shadows |
| `muted` | #BEBEBE | #3D3D3D | Body copy |
| `faint` | #969696 | #5A5A5A | Metadata, labels |
| `accent` (fill) | #FFE500 | #FFE500 | Primary CTA fill, highlights, selection |
| `accent-text` | #FFE500 | #5C4500 | Accent as **text**: yellow text is never used on white |
| `cyan` / `cyan-text` | #00E5FF / #00E5FF | #00E5FF / #005863 | Secondary rhythm colour |
| `positive` / `critical` | #4ADE80 / #FF7A7A | #156A3A / #B02020 | Status |

### Measured contrast (WCAG 2.x, verified 2026-12-10)

Lowest pairing per token, across `bg`, `bg-subtle`, `surface-hover`:

| Token | Dark (min) | Light (min) |
|---|---|---|
| ink | 16.67 | 19.24 |
| muted | 8.97 | 9.95 |
| faint | **5.64** | 6.32 |
| accent-text | 13.07 | 8.34 |
| cyan-text | 10.84 | 7.47 |
| positive / critical | 9.57 / 6.60 | 6.10 / 6.26 |
| ink on accent fill | 15.52 | 16.46 |

Every text pairing passes AA (4.5:1); most pass AAA. **Rule:** any new text token must clear 4.5:1 on `surface-hover` (the darkest/lightest surface it can sit on), not just on `bg`.

## 3. Typography

| Role | Family | Notes |
|---|---|---|
| Display + body | **Inter** (variable 400–900) | `cv02 cv03 cv04 ss01` features on |
| Labels, metadata, code | **JetBrains Mono** 400/500 | Uppercase, tracked `0.12–0.14em` |

| Step | Size | Line-height | Use |
|---|---|---|---|
| `display-xl` | clamp(2.15rem → 5rem) | 0.96 | Hero H1 only |
| `display-lg` | clamp(2.25rem → 3.5rem) | 1.0 | Page H1 |
| `display-md` | clamp(1.875rem → 2.75rem) | 1.05 | Section H2 |
| `display-sm` | clamp(1.375rem → 1.75rem) | 1.15 | Card H3 |
| body (`.prose-body`) | 15px → 16px | 1.7 | Running text |
| `label` | 11px mono | 1.2 | `[ 01 / SECTION ]` metadata |

Rules: headings `font-extrabold uppercase tracking-tight`, `text-wrap: balance`. Body copy is capped at `max-w-prose` (38rem ≈ 65–75 characters). **Never let running text span a full `max-w-content` row.**

## 4. Layout & spacing

- Container: `.shell` = `max-w-content` (74rem) + `px-5 / sm:px-8 / lg:px-10`
- Section rhythm: `.section` = `py-section` (clamp 4rem → 7.5rem), `scroll-mt-24` for the fixed header
- Section header: always `SectionHeader` (index label → H2 → lede → optional action)
- Breakpoints verified: 375 / 768 / 1024 / 1440, no horizontal overflow
- Wide content cards split into **story | evidence** columns at `lg` (see Work card)

## 5. Components

### Buttons (`src/components/ui/Button.jsx`)
| Variant | Look | When |
|---|---|---|
| `primary` | accent fill, hard shadow | One per view: the main next step |
| `secondary` | surface fill, hard shadow | The second high-intent action |
| `cyan` | cyan fill | Rare, for rhythm only |
| `ghost` | no shadow, border on hover | Tertiary; prefer a `.link-underline` text link |

Sizes: `md` and `lg` are ≥ 44px tall. `sm` (40px) only for dense desktop chips.

### Cards
- `.card`: read-only block, border, no shadow
- `.card-interactive`: lifts −2px with an 8px shadow on hover, presses in on `:active`, and **mirrors the hover state on keyboard focus** of its `.stretched` link (`:has()`)
- One link per card via `.stretched` (keeps one tab stop); secondary actions sit above it with `relative z-10`

### Work card anatomy (order is deliberate)
1. Tone bar `[ WORK / 001 ]` + domain + year
2. Title + role + status badge
3. One-liner (`max-w-prose`)
4. **Outcome** (labelled, accent rule): the claim being assessed
5. System pipeline (blueprint surface) · Stack (labelled)
6. Footer: "Read case study" + Live / Source

## 6. Motion

Motion lives in `src/motion.css` (plain CSS, unlayered); `index.css` keeps only the press and reveal primitives.

| Pattern | Mechanism | Duration / easing |
|---|---|---|
| Opening curtain | `IntroCurtain.jsx` + `.intro-*`, once per session on `/`, Esc / "Skip intro" | 1–2s, expo/power curves |
| Entrance gating | `html.intro-open #main *` pauses every entrance until the hero is uncovered | n/a |
| Headings | `SplitText`: letters rise out of a per-word mask | 850ms `cubic-bezier(.16,1,.3,1)`, 22ms/letter |
| Scroll reveal | `Reveal` (IntersectionObserver + `.reveal`), 26px rise + `scale(.985)` | 900ms expo-out |
| Hero stats | `CountUp` (CSS `@property`) + staggered `animate-reveal-up` | 90ms stagger |
| Hero accent | `.stamp-in` on the "Engineer" box (shadow settles while letters rise inside) | 420ms `cubic-bezier(.8,0,.2,1)` |
| Press | `.nb-press`, `.nb-press-sm`, `.card-interactive` | 220ms `cubic-bezier(.2,.8,.2,1)` |
| Pipeline trace | `.pipeline-node` fills in order on card hover / focus | 160ms colour, 70ms per-node delay |
| Page enter / nav pill / theme | `.page-enter`, active-route pill, View Transitions circular reveal | see `motion.css` |

Rules:
- Animate **transform / opacity / colour only**
- Any new entrance animation must sit under `#main` so the curtain can hold it
- `prefers-reduced-motion: reduce` collapses durations **and delays** globally, forces reveals visible, cancels the stamp (final shadow shown) and removes press transforms
- **No animation library at runtime.** The curtain was ported from a GSAP timeline to CSS transitions, and everything else is CSS too. GSAP would add roughly 25 KB gzipped, and JS entrance tweens flash against prerendered HTML. Reconsider only for scroll-linked timelines CSS cannot express
- Measuring tip: elements still waiting to reveal are at `scale(.985)`, so `getBoundingClientRect()` reads 44px targets as 43.3px. Check `offsetHeight`, or measure with reduced motion

## 7. Accessibility

- Focus: 3px solid `ink` outline, 2px offset (4px for cards), never the accent (it disappears on accent fills)
- Skip link to `#main`; `main` is focusable
- Touch targets ≥ 44px for every link and button in the Hero, What-I-Build and Contact sections (verified)
- Icon-only buttons carry `aria-label`; decorative icons `aria-hidden`
- Status is never colour-only (StatusBadge carries text)

## 8. Behavioural (ux-psychology) rules for this site

| Principle | Rule here |
|---|---|
| First impression / anchoring | H1 states the role; the **first stat agrees with the H1** (Systems shipped leads, teaching follows) |
| Hick's law | Hero has two weighted CTAs: case studies, résumé. Other audiences get text links |
| Chunking | Work cards split story vs evidence; labelled `Outcome` / `Stack` / `System pipeline` |
| Authority / social proof | Every capability claim links to a shipped artefact (`Proof: …`). Only figures the owner can evidence (`profile.js` rule) |
| Von Restorff | On the Contact CTA, the recruiter route is the accent-shadowed default; the student route stays equal size |
| Friction | Direct channels (email, WhatsApp, résumé) are full 44px buttons, not small print |
| Ethics | No fake scarcity, no invented metrics, no countdowns |

## 9. Generator deltas (why this differs from the raw `ui-ux-pro-max` output)

| Generator said | Decision | Reason |
|---|---|---|
| Space Mono for heading + body | **Rejected** for body; kept JetBrains Mono for labels only | Monospace body copy measurably slows reading; the mono "technical" voice is already carried by labels |
| Slate #0F172A bg + green #22C55E CTA | **Rejected** | Would discard the brand yellow/cyan, whose contrast is already tuned and verified (§2) |
| "Portfolio Grid", masonry, hover overlay, lightbox | **Rejected** | Projects here are systems, not visuals; there are no screenshots to grid. Case-study cards serve recruiters better |
| Rounded buttons, blurred shadows (generic component specs) | **Rejected** | Contradicts the shipped neo-brutalist system |
| Bold hover, large type, 200–300ms, WCAG checks, reduced motion | **Adopted** | Already aligned or applied in this pass |

## 10. Anti-patterns

- Emoji as icons (use lucide-react)
- `rounded-*`, blurred or alpha shadows
- Yellow text on light backgrounds (use `accent-text`)
- Scale-on-hover that shifts layout
- Body text wider than `max-w-prose`
- More than two weighted CTAs in one view
- Unverifiable numbers or testimonials
