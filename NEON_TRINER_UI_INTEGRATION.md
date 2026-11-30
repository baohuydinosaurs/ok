# NEON TRINER UI Integration Register
**Review date:** 2026-11-30  
**Scope:** ThreeUI visual references + Lucian UX/UI components  
**Decision:** UI reference selection closed. No further catalog batches.

## Status ledger
- **93 Lucian items:** USER-APPROVED across the 11 recorded batches. Exact IDs and names below were checked against the official English TSV catalog.
- **10 ThreeUI pages:** SELF-APPROVED as visual/interaction references under the user's delegated instruction. These are not separate feature approvals and are not copied wholesale.
- **DOCUMENTED:** this register, both Android mobile prompts (MOBILE FULL and MOBILE LITE), and the HTML dossier.
- **IMPLEMENTED / VERIFIED:** NOT CLAIMED. No runtime UI change is represented by this document.

## Repository reality and integration gate
The inspected `main` baseline contains `NEON_CREATIVE_STUDIO_PB1_LANDSCAPE_FIXED (6).html`, a 332,765-character single-file prototype with one inline script, 69 unique element IDs, no external script/style URLs and no `localStorage` use. It is not the modular canonical application described by the project specification. Preserve it as a behavior/reference baseline; do not extend it into a larger monolith. Before shipping these patterns, migrate behavior incrementally into the required modular application, retain parity, and add module contracts and tests.

ThreeUI's public package is React + Three.js oriented. Its package manifest declares React and Three.js peer dependencies, so it is not a drop-in dependency for the current vanilla HTML prototype. Lucian supplies self-contained HTML/CSS/JS patterns and a framework-aware porting approach; adapt only selected patterns into the canonical architecture.

## ThreeUI references selected
These ten pages are **visual references only**. Their exact source, assets, fonts, and licensing status must be checked individually before reuse. Do not assume every page is in the MIT Community subset; do not reuse remote preview images as project assets.

| Reference | Intended NEON TRINER use |
|---|---|
| [Ashen One Holo Card](https://threeui.com/hero/dark-souls-holo-card/ashen-one) | Premium asset/resource cards, restrained holographic tilt and selected-state lighting |
| [Saltmere](https://threeui.com/landing-pages/saltmere) | Spatial 3D scene presentation and interactive canvas framing |
| [Kage Landing Page](https://threeui.com/landing-pages/kage-landing-page) | Cinematic entry screen, clear chapter hierarchy and scroll/scene transitions |
| [Bestsellers Book Showcase](https://threeui.com/hero/bestsellers-book-showcase) | Template, preset and asset-library showcase |
| [Codex Astra](https://threeui.com/motion-design/codex-astra) | AI Core visual language, agent activity and cosmic data visualization |
| [Studio Glass](https://threeui.com/three-js/studio-glass) | Workspace surfaces, depth, controlled glass and lighting |
| [Meng Timeline](https://threeui.com/motion-design/meng-timeline) | Video/animation timeline, clip focus and temporal navigation |
| [Emberline Signal](https://threeui.com/motion-design/emberline-signal) | Generation status, signal visualization and restrained kinetic typography |
| [Vanta Rift Landing Page](https://threeui.com/landing-pages/vanta-rift-landing-page) | Portal navigation, scene transitions and immersive section hierarchy |
| [Animated Top Dock / Glass](https://threeui.com/css/animated-top-dock/glass) | Global quick-action dock; desktop hover enhancement with touch-safe mobile behavior |

## Integration architecture
1. **Design system:** one source of truth for color roles, typography, spacing, radii, elevation, borders, focus rings, motion curves, z-layers and semantic states. Keep light/dark values and contrast checks. Do not create a separate token universe for each module.
2. **Application shell:** cinematic intro; compact top bar; collapsible desktop side rail; touch-first mobile bottom navigation; global search and command palette; consistent notifications and contextual actions.
3. **Creative workspace:** split panes, file/resource tree, canvas/viewport, minimap, selection model, layer stack, vector/gradient tools, snap/grid guides, inspector and undo/redo. Panels must share state and selection; no isolated demo cards.
4. **Code/data workspace:** editor, diff review, foldable code/JSON, find/replace, regex, CSV mapping, conflict merge and line cleanup. Preserve source text and provide deterministic undo/redo.
5. **AI interaction layer:** prompt input, streaming output, thinking state, agent steps, explicit tool approval and optional voice orb. Distinguish simulated/local examples from connected providers; AI remains optional.
6. **Workflow and diagnostics:** real task queue, approval trail, event replay, logs, capacity/storage telemetry, release gates and network diagnosis. Sample data must be visibly labelled.
7. **Publishing/site-builder patterns:** hero, bento, testimonial, pricing, CTA, phone input and mini-player patterns are conditional building blocks for a published website preview or future media surface. Do not force marketing/commerce widgets into the core developer workspace.

## Lucian catalog: all 93 user-approved items
The official catalog was fetched on 2026-11-30. IDs and names below are exact catalog matches. The category is the catalog's category label.

| ID | Category | Exact catalog name |
|---:|---|---|
| #027 | Inputs & Search | Expanding top-bar search |
| #032 | Inputs & Search | Drag-and-drop upload |
| #038 | Menus & Tabs | Right-click context menu |
| #040 | Menus & Tabs | Expanding side rail |
| #041 | Menus & Tabs | Notched bottom tab bar |
| #046 | Menus & Tabs | Command palette |
| #055 | Cards & Content | Vinyl record player card |
| #060 | Cards & Content | Day–night compare slider |
| #083 | Loading & Progress | Queue bar turning into progress |
| #086 | Loading & Progress | Streaming AI answer |
| #101 | Layout, Schedule & Design | Split workspace |
| #102 | Layout, Schedule & Design | Nested file tree |
| #104 | Layout, Schedule & Design | Canvas minimap |
| #113 | Layout, Schedule & Design | Pixel icon workbench |
| #114 | Layout, Schedule & Design | Vector pen path |
| #115 | Layout, Schedule & Design | Gradient stops |
| #117 | Layout, Schedule & Design | Spacing ruler |
| #118 | Layout, Schedule & Design | Type specimen |
| #119 | Layout, Schedule & Design | Layered shadows |
| #120 | Layout, Schedule & Design | Linked corner radius |
| #121 | Layout, Schedule & Design | Grid layout builder |
| #122 | Layout, Schedule & Design | Layer stacking order |
| #123 | Layout, Schedule & Design | Blend modes |
| #124 | Layout, Schedule & Design | Contrast checker |
| #125 | Layout, Schedule & Design | Snap guides |
| #126 | Document & Data Editing | Markdown twin note |
| #127 | Document & Data Editing | Change hunk review |
| #128 | Document & Data Editing | Find and replace |
| #129 | Document & Data Editing | Foldable code blocks |
| #130 | Document & Data Editing | CSV field mapper |
| #141 | Document & Data Editing | Shortcut recorder |
| #142 | Document & Data Editing | Translation phrase pairing |
| #143 | Document & Data Editing | Calculating cells |
| #144 | Document & Data Editing | Column order editor |
| #145 | Document & Data Editing | Word-level transcript fix |
| #146 | Document & Data Editing | JSON value tree |
| #147 | Document & Data Editing | Regex playground |
| #148 | Document & Data Editing | Citation formatter |
| #149 | Document & Data Editing | Conflict sentence merge |
| #150 | Document & Data Editing | Line tidier |
| #151 | Analytics & Data | Weekly contribution grid |
| #152 | Analytics & Data | Drill-down treemap |
| #153 | Analytics & Data | Visit-to-purchase flow |
| #154 | Analytics & Data | Overlapping skill radar |
| #155 | Analytics & Data | Scatter plot picker |
| #156 | Analytics & Data | Box plot outliers |
| #157 | Analytics & Data | Stacked usage areas |
| #158 | Analytics & Data | Profit waterfall bridge |
| #160 | Analytics & Data | Conversion funnel |
| #166 | Analytics & Data | Log error filter |
| #170 | Analytics & Data | Timeline that zooms into an incident |
| #171 | Analytics & Data | Capacity budget split |
| #173 | Analytics & Data | Compass calibration |
| #174 | Analytics & Data | Wind rose |
| #175 | Analytics & Data | Normalized comparison rails |
| #176 | Workflow & Systems | Version filmstrip |
| #177 | Workflow & Systems | Branching edit history |
| #178 | Workflow & Systems | Bulk selection dock |
| #179 | Workflow & Systems | Clipboard shelf |
| #180 | Workflow & Systems | Approval sign-off line |
| #181 | Workflow & Systems | Workload dispatcher |
| #182 | Workflow & Systems | Queue caller |
| #184 | Workflow & Systems | Role permission matrix |
| #188 | Workflow & Systems | Canary rollout |
| #189 | Workflow & Systems | Release promotion gate |
| #191 | Workflow & Systems | Event replay tape |
| #197 | Workflow & Systems | Guided spotlight tour |
| #198 | Workflow & Systems | Network path diagnosis |
| #201 | Sections & Content | Step-by-step automation flow |
| #202 | Data Motion | Rising isometric data blocks |
| #203 | Commerce & Pricing | Leader-lined product hotspots |
| #204 | Data Motion | Regrouping budget bubbles |
| #205 | Text Motion | Rippling letter logo |
| #206 | Data Motion | Springy relationship network |
| #207 | Social Proof | Two-column testimonial wall |
| #208 | Navigation | Cursor-magnified app dock |
| #209 | Forms & Input | Country-aware phone number input |
| #210 | Social Proof | Webinar sign-up card with a growing crowd |
| #211 | Hero & Backgrounds | Glow-border sign-up CTA |
| #212 | Navigation | Hide-on-scroll header |
| #213 | Sections & Content | Auto-advancing feature tabs |
| #214 | Sections & Content | Living bento feature grid |
| #215 | App Screens | Support chat from a launcher bubble |
| #216 | Hero & Backgrounds | Staggered hero entrance |
| #217 | Commerce & Pricing | Plan comparison with differences only |
| #218 | App Screens | Mini player that docks on scroll |
| #452 | Inputs & Search | AI prompt box |
| #453 | Loading & Progress | Thinking text |
| #454 | Loading & Progress | Agent task steps |
| #455 | Alerts & Feedback | Tool call approval |
| #456 | Inputs & Search | Ghost suggestion |
| #458 | Loading & Progress | AI voice orb |
| #472 | Widgets & Charts | Storage meter |

## Canonical mobile prompts
- `PROMPT_MOBILE_FULL.txt`: complete high-fidelity Android profile for powerful phones.
- `PROMPT_MOBILE_LITE.txt`: complete resource-optimized Android profile for weak-to-midrange phones.
- Both prompts retain the same approved inventory and application capabilities; only resource budgets, rendering strategy and fallbacks differ.

## Staging and acceptance
- **P0 shell/editor:** navigation, search/command, split workspace, file tree, canvas/minimap, layers, vector/gradient controls, shortcuts and accessible interaction primitives.
- **P1 AI/workflow/diagnostics:** prompt/streaming/agent/tool approval, workflow queue, diff/event replay, logs, telemetry, release and network diagnostics.
- **P2 publishing patterns:** marketing, social-proof, commerce and media patterns live only in the site-builder/publishing contexts where they solve a real task.
- P0/P1/P2 are implementation order, not deletion. All 93 user-approved Lucian entries remain in the requirements ledger; consolidate repeated primitives instead of creating duplicate components.
- MOBILE FULL and MOBILE LITE expose the same approved features. FULL enables the richest safe mobile rendering on powerful phones; LITE uses compact layouts, smaller assets and lower-cost renderers on weak-to-midrange phones. Neither profile removes functionality.
- Respect reduced motion, keyboard/focus, screen readers, contrast, text scaling, safe areas, virtual keyboards, touch targets and portrait fallback. Never make hover the only interaction.
- Lazy-load 3D, shaders and expensive previews. Handle WebGL context loss, cancellation, resize, disposal and memory limits. Avoid mandatory paid services and new runtime dependencies without compatibility, license and bundle-budget review.
- Every component must have a real state contract, loading/empty/error/success states, keyboard/touch behavior, accessibility labels and tests. No dead buttons or fake live integrations.
- Keep the original license notice for reused MIT code. Audit fonts, models, textures, thumbnails and third-party assets separately.

## Sources
- [Lucian official introduction](https://lucianlabs.dev/en/uxui-prompt/introducing/)
- [Lucian official catalog](https://github.com/Seokwoooo/lucian-uxui-prompt/blob/main/api/v1/en/catalog.tsv)
- [ThreeUI package manifest](https://github.com/MengTo/threeui/blob/main/package.json)
- [ThreeUI MIT license](https://github.com/MengTo/threeui/blob/main/LICENSE)
