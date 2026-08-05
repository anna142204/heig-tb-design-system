Read `docs/project/frontend/design-system.md` before creating or modifying a `templates/ds/` component.

**Whenever a visual/design convention is introduced or changed** (typography, spacing, color usage, line-height, radius, z-index, ...) — whether decided in conversation or found while fixing a component — reflect it in both `docs/project/frontend/design-system.md` (the source convention doc) and the "Key reminders" list below, in the same turn. Don't let a decision live only in a component's code or in chat history; the next piece of work needs to find the rule, not rediscover it.

Key reminders:
- **Adoption is incremental, page by page.** Only migrate call sites that are already on a page extending `base_tailwind.html.twig` — `tw:` classes generate no CSS on plain `base.html.twig` pages. Don't migrate every call site of a legacy component just because you built its `ds/` replacement; leave the rest on the old implementation until their page migrates separately.
- **Every `templates/ds/` component — including `_primitives/` — needs a matching PHP class** at `src/Twig/Components/Ds/<Name>.php` with `#[AsTwigComponent(name: 'Ds:<Name>', template: '...')]`. `ds/` is not the configured anonymous-component directory (that's `theme_mdb/components/`), so a template with no class throws "Unknown component" at render time.
- Variants go through `html_cva()` (`base` + `variants` + `default_variant`) — never hand-concatenate variant classes with ternaries
- Typography: use the raw scale step directly (`tw:text-xs`, `tw:text-sm`, ...) per the convention table in the doc — no semantic size aliases
- Line-height/letter-spacing: follow the convention table in the doc (`leading-none` for counters, `leading-4` for badges/tags/inline labels, `leading-5` for buttons, `leading-tight` for headings, `leading-snug` for body/multi-line, `tracking-wider` for uppercase micro-labels) — don't pick one ad hoc per component
- Never hand-edit a `.stories.ts` file — it's generated from the Twig via `npm run generate:stories`
- Icons: always `<twig:Common:Icon name="...">` — never raw `<i class="fa-...">`. Pass `style=""` alongside the `tw:w-*/h-*` size class
- Build for desktop, tablet, and mobile — not desktop-only. `tw:lg:` is the main structural breakpoint, `tw:sm:` for minor content swaps; add `tw:md:`/others whenever a viewport range needs its own adjustment
