# Westerly AI

This file is the source of truth for the brand. The live page is the source of truth for colour values. Do not change how the site looks when you apply these rules.

## Name

Westerly AI is a business name of Disano Enterprises Pty Ltd, ABN 53 643 241 632.

The footer legal line stays exactly:

Westerly AI, a business name of Disano Enterprises Pty Ltd, ABN 53 643 241 632

## Logo

The mark is a westward arrow in `currentColor`, joined to an orange node network. The nodes and their connecting strokes use `--accent` (`#f26a1f`).

The wordmark reads Westerly ΛI. "Westerly" is Outfit Medium, weight 500, with letter-spacing of -0.01em. The ΛI monogram is the stroked path already used in the header. It uses the same colour as the word. It is not a text character.

Clear space is at least the height of the arrow head. Minimum width is 120px for the full lockup and 24px for the mark.

Never recolour the nodes. Never stretch, rotate, or add effects. Never put the logo on busy imagery without the dark scrim.

Use the files in `public/brand/`. Do not redraw the mark. `favicon.svg` and `og.png` stay as they are.

- `logo-full.svg` uses ink `#1d1d1f` for the arrow and the wordmark. Nodes stay orange.
- `logo-full-black.svg` uses `#000000` for the arrow and the wordmark. Nodes stay orange.
- `logo-full-white.svg` uses `#ffffff` for the arrow and the wordmark. Nodes stay orange.
- `logo-mark.svg` is the arrow and the node network only.

## Colours

Use the CSS variables in `src/styles/tokens.css`. These are the live `:root` values. Do not change the rendered colours.

| Token | CSS variable | Live value |
| --- | --- | --- |
| Background | `--bg` | `#ffffff` |
| Alternate background | `--bg-alt` | `#f5f5f7` |
| Dark background | `--bg-dark` | `#000000` |
| Dark tile | `--tile-dark` | `#1d1d1f` |
| Ink | `--ink` | `#1d1d1f` |
| Secondary ink | `--ink-secondary` | `#6e6e73` |
| Ink on dark | `--ink-dark` | `#f5f5f7` |
| Secondary ink on dark | `--ink-dark-secondary` | `#a1a1a6` |
| Accent | `--accent` | `#f26a1f` |
| Accent text | `--accent-text` | `#c4490a` |
| Hairline | `--line` | `rgba(0, 0, 0, 0.08)` |
| Strong hairline | `--line-strong` | `#d2d2d7` |
| Hairline on dark | `--line-dark` | `rgba(255, 255, 255, 0.14)` |

`--line` and `--line-dark` are the rgba values above. Keep those values. Do not swap them for another notation.

Orange is used sparingly: one accent per view. `--accent` is for fills, nodes, and highlights only. Orange text on a light background uses `--accent-text`.

The live page already uses the accent on eyebrows, links, and step numbers. Leave those uses as they are. Do not add a new accent colour.

These extra tokens match colours that are already on the page. Use them. Do not add a raw colour for the same job.

| CSS variable | Live value | Use |
| --- | --- | --- |
| `--header-bg` | `rgba(255, 255, 255, 0.78)` | Header bar |
| `--selection` | `rgba(242, 106, 31, 0.18)` | Text selection |
| `--focus-ring` | `rgba(242, 106, 31, 0.14)` | Focus ring |
| `--form-error` | `#9f2d2d` | Form error text |
| `--hero-kicker` | `rgba(245, 245, 247, 0.72)` | Hero kicker |
| `--hero-muted` | `rgba(245, 245, 247, 0.62)` | Muted hero words |
| `--hero-lede` | `rgba(245, 245, 247, 0.84)` | Hero lede |
| `--hero-scrim-top` | `rgba(13, 13, 15, 0.5)` | Hero scrim |
| `--hero-scrim-mid` | `rgba(13, 13, 15, 0.62)` | Hero scrim |
| `--hero-scrim-bottom` | `rgba(13, 13, 15, 0.38)` | Hero scrim |
| `--hero-scrim-strong` | `rgba(13, 13, 15, 0.84)` | Hero scrim |
| `--hero-scrim-soft` | `rgba(13, 13, 15, 0.18)` | Hero scrim |
| `--hero-scrim-clear` | `rgba(13, 13, 15, 0)` | Hero scrim |

## Type

Display text uses `--font-display`: SF Pro Display, then Helvetica Neue, then Outfit.

Body text uses `--font-text`: SF Pro Text, then Helvetica Neue, then Outfit.

The logo uses `--font-logo`: Outfit.

Use sentence case for headings. Do not set body text in all capitals.

## Shape

Tiles use `--radius-tile` (26px). Inputs use `--radius-input` (12px). Buttons and tags use `--radius-pill` (999px).

The desktop hero frame uses `--radius-hero` (32px). The skip link uses `--radius-skip` (10px). Leave both as they are.

Dividers are hairlines. Surfaces are flat.

Do not add glows, gradients, drop shadows, badges, or decorative backdrops. The hero picture keeps its dark scrim. The focus ring stays.

## Motion

Use a subtle fade-in on scroll only. Respect `prefers-reduced-motion`.

The live page also has a slow drift on the hero picture when motion is allowed. Leave that drift as it is. Do not add new motion.

## Voice

Write in plain, calm, specific sentences. Use Australian English.

Make no hype claims. Never add clients, logos, testimonials, case studies, metrics, or named past employers.

Any illustrative UI must be labelled "Illustrative".

## Offers

The five service lines use these names. A new brief stores the name.

- Enterprise Agent Governance & Guardrails — a fixed-scope audit, over two to three weeks, of agentic readiness, risk, and guardrails. For enterprises moving from chatbots to autonomous agents. Grounded in six or more years leading Responsible AI and AI governance across multi-market insurance operations.
- Fractional Head of AI & Agentic Transformation — ongoing monthly advisory, or outcome-linked fractional leadership, to stand up AI units, rework workflows for agentic teams, and shift delivery from static roadmaps to evals.
- Energy, Utility & Industrial AI Systems — fixed-scope diagnostics and deployment for asset-heavy sectors: network risk modelling, operational and spatial demand forecasting, sensor analytics, and plant engineering optimisation across WA, Australia, and Canada.
- Fixed-Price Agentic Workflow Sprints — fixed-scope builds, over two to four weeks, that automate high-friction enterprise workflows: proposal scoping, ERP and SAP backend data-to-costing pipelines, and operational reporting. Priced on outcomes rather than day rates. From AUD 20,000.
- Board & Executive AI Immersion Briefings — half-day sessions for executives and boards, in Perth or remote, that close the AI understanding gap with live agentic demonstrations and practical governance guidance.

Use these names exactly.

Fractional retainers are monthly advisory. Do not state a retainer price.

The form also stores Other / Not sure yet.

## Contact

The only contact address is general@westerlyai.com.au.
