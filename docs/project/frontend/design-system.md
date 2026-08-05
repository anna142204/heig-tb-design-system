# Design System (`templates/ds/`)

> Prerequisite: read the "Styling" section of [`ui.md`](ui.md) first — this doc assumes
> the Tailwind stack (`tw:` prefix, `.tw-scope`) documented there.

`templates/ds/` is the shared component library for the Tailwind stack: presentational,
theme-aware building blocks (`Button`, `Select`, `Badge`, ...) consumed as Twig
components (`<twig:Ds:Button ... />`) across `base_tailwind.html.twig` pages.
Shared sub-parts that aren't standalone components live in `templates/ds/_primitives/`
(e.g. `Label`, `DropdownPanel`) and are composed into the public components.

**Adoption is incremental, page by page** — this isn't a rip-and-replace of the whole
app. Only pages that already extend `base_tailwind.html.twig` (see [`ui.md`](ui.md))
can use `ds/` components at all, since `tw:`-prefixed classes have no generated CSS
on plain `base.html.twig` pages. When a legacy piece of UI (a modal, a table, ...)
still has many call sites on non-Tailwind pages, migrate the ones that are already on
the Tailwind stack and leave the rest on their existing implementation — don't force
a page onto the Tailwind stack just to adopt one component (see `Ds:Modal` below for
a worked example of this: 1 migrated call site out of ~30).

## Component anatomy

Each component is `templates/ds/<Name>/<Name>.html.twig` (+ a generated
`<Name>.stories.ts`, see below), backed by a PHP class at
`src/Twig/Components/Ds/<Name>.php`:

```php
#[AsTwigComponent(name: 'Ds:<Name>', template: 'ds/<Name>/<Name>.html.twig')]
final class <Name> { public string $size = 'medium'; /* ... one typed public prop per @options line ... */ }
```

**This PHP class is required, including for `_primitives/`** — anonymous
(class-less) Twig components only work under the directory configured as
`anonymous_template_directory` in `twig_component.yaml`, which is
`theme_mdb/components/`, not `ds/`. Skipping the class throws "Unknown component
… no matching anonymous component template was found" at render time. For a
`_primitives/` component the `template:` path includes the `_primitives/<Name>/`
segment (see `Ds/DropdownPanel.php`); the component is still referenced as
`<twig:Ds:Name>`, without `_primitives` in the tag.

Conventions inside the template, in the order they appear in a file:

- **Props via `{% set x = x|default(...) %}`** at the top, one per line. Document the
  allowed values inline with `{# @options a, b, c #}` — the story generator reads
  this annotation to build Storybook controls, so keep it accurate and in sync
  whenever you add/remove a variant value.
- **Boolean props** normalized with `(x|default(false)) in [true, 'true', '1', 1]`
  (props can arrive as Twig booleans or as strings from HTTP/Live Component state).
- **Variants via `html_cva()`**: `base` (shared classes) + `variants` (one key per
  axis, e.g. `variant`, `size`, `state`) + `default_variant`. Don't hand-concatenate
  variant classes with ternaries — always go through `html_cva` so the story
  generator can discover the variant axes automatically.
- **Always forward `attributes`**: `{{ attributes is defined ? attributes.without('class') }}`
  on the root tag, and merge classes via `.apply({...}, attributes.render('class'))`
  rather than overwriting `class` outright — callers must be able to extend/override.
- **Reuse `_primitives/`** for cross-component chrome (label markup, dropdown panel
  shell, tooltip bubble) instead of re-implementing it. Add a new primitive only
  when at least two public components need the same non-trivial markup.
- **Hover reveals (tooltips, hints) need a touch fallback.** `:hover` doesn't exist on
  touchscreens, so a CSS-only `group-hover/tip` reveal is invisible on tablet/mobile.
  Use `<twig:Ds:Tooltip>` (`_primitives/Tooltip`) for the bubble, wrap trigger + it in
  a parent with `tw:relative tw:group/tip`, and attach
  `stimulus_controller('tap-tooltip')` on that parent with
  `data-tap-tooltip-target="trigger" data-action="click->tap-tooltip#handleTap"` on
  the trigger — first tap reveals it instead of navigating, exactly like hover does
  on desktop.
- **Stimulus** for interactivity (`stimulus_controller()`, `data-action`,
  `data-<controller>-target`) — same rules as [`ui.md`](ui.md)/the `stimulus` skill,
  no raw `data-*` wiring.

## Icons

Always use `<twig:Common:Icon name="..." />` (`src/Twig/Components/Common/Icon.php`) —
never a raw `<i class="fa-...">`, in any `templates/ds/` component. Size it with a
`tw:w-* tw:h-*` class (`tw:w-3 tw:h-3` for a small inline glyph like a chevron or
checkmark, `tw:w-4 tw:h-4`/`tw:w-5 tw:h-5` for a component's primary/content icon) —
always pass `style=""` alongside the size class, since the component's inline-style
default (12px) otherwise wins over it.

The icon set is Lucide (https://lucide.dev/icons) plus a few custom Figma glyphs. If
a name you need isn't in the `ICONS` array yet, add it (copy the `<path>`s straight
from lucide-static, don't hand-draw one) rather than falling back to FontAwesome.

Don't introduce a third icon mechanism.

## Storybook

- `.stories.ts` files are **generated**, not hand-written: run
  `npm run generate:stories -- <Name>` (add `--force` to regenerate an existing one)
  or `npm run generate:stories -- --all`. Never edit a `.stories.ts` file directly —
  edit the Twig `@options`/props/`html_cva` instead and regenerate.
- Generated stories are gitignored; only the `.twig` is the source of truth.
- The generator maps `html_cva` variant axes to `select` controls, `|default(false)`
  props to `boolean` controls, and everything else to `text` controls unless a
  `@options` annotation says otherwise.

## Design tokens

Tokens live in `assets/styles/tailwind.css` (`@theme` block). Treat the roles below
as rules to apply when writing a component, not as CSS trivia to look up each time.

### Typography — use the raw scale step, follow this convention

Use the raw Tailwind utility (`tw:text-xs`, `tw:text-sm`, ...) directly in markup,
applied consistently per the table below:

| Step | Use for |
|---|---|
| `tw:text-2xs` (10px) | A glyph inside an already-small control (e.g. a dismiss/close icon). Not for standalone body/label text — at this size, restructure the layout rather than shrinking text further. |
| `tw:text-xs` (12px) + `tw:font-medium` | Badge/tag/caption text, small inline icon glyphs, dense micro-labels |
| `tw:text-sm` (14px) | The default compact-UI body size: form label, helper/error text, alert/body text, table cell, tab/toggle label |
| `tw:text-base` (16px) | A headline inside a card/panel, large-size form control text, modal title (+ `tw:font-semibold`) |
| `tw:text-lg` (18px) + `tw:font-medium` | A section heading inside a panel/group |
| `tw:text-xl` (20px) + `tw:font-medium` | Page-level heading override |

Headings (`h1`-`h4`) and `p` are styled automatically inside `.tw-scope`
(h1 30px, h2 24px, h3 18px, h4/p 16px) — don't re-style them per component.

### Line-height & letter-spacing

| Utility | Use for |
|---|---|
| `tw:leading-none` | A counter or single digit/short number with no wrapping (badge overlay, inline count) |
| `tw:leading-4` | Badge, tag, pill, or an inline label next to a control (checkbox/radio label) |
| `tw:leading-5` | Button label |
| `tw:leading-tight` | A heading or 1-2 line title |
| `tw:leading-snug` | Body copy or a multi-line list |
| `tw:tracking-wider` | An uppercase micro-label or section header (pair with `tw:uppercase`) |

`tw:leading-none` relies on a project-level override in `tailwind.css` (Flowbite's
own theme ships a buggy `--leading-none: 1px`) — always use the utility, never a raw
`line-height` style.

### Spacing

| Context | Utility |
|---|---|
| Between buttons | `tw:gap-2.5` (10px) |
| Between form fields | `tw:gap-4` (16px) |
| Between modal elements | `tw:gap-6` (24px) |
| Between page sections | `tw:gap-8` (32px) |
| Page padding | `tw:p-6` (24px) |

### Color — status suffix convention

Applies to `brand`, `success`, `warning`, `danger`, `info`:

| Suffix | Maps to step | Use for |
|---|---|---|
| *(none)* | 700 | Main color — `tw:bg-brand`, `tw:text-danger` |
| `-soft` | 050 | Light background — `tw:bg-success-soft` |
| `-medium` | 100 | Tinted background — `tw:bg-warning-medium` |
| `-strong` | 800 | Dark / hover — `tw:bg-danger-strong` |
| `-subtle` | 100 | Light border — `tw:border-success-subtle` |

### Color — neutral surface depth

Four fixed depth levels, always in this order (don't invent a fifth or reorder):

| Token | Value | Use for |
|---|---|---|
| `neutral-primary` | white | Card, modal, overlay |
| `neutral-secondary` | neutral-050 | Page/section background |
| `neutral-tertiary` | neutral-100 | Hover, filled container |
| `neutral-quaternary` | neutral-200 | Border, divider, pressed |

### Color — border tokens

| Token | Maps to | Use for |
|---|---|---|
| `border-default-subtle` | neutral-050 | Very light separator on an already-light surface (rare) |
| `border-default` | neutral-100 | Low-emphasis divider |
| `border-default-medium` | neutral-300 | **Default choice** for component borders |
| `border-default-strong` | neutral-400 | Interactive control needing more contrast against white |
| `border-buffer-medium` | brand-200 | Tinted border on a brand-tinted surface |

Border width: default to `tw:border` (1px, all sides). Use a single-edge variant
(`tw:border-t`, `tw:border-b`, `tw:border-e`) for a divider against one edge only.
Reserve `tw:border-b-2` for an active-state indicator — don't use a 2px border for a
plain static border.

### Radius & shadow

Use the named scale (`tw:rounded-xl`, `tw:shadow-md`, ...) — never an arbitrary
value (`tw:rounded-[10px]`). If a needed size is missing from the scale, add it to
the `@theme` block in `tailwind.css` rather than reaching for an arbitrary value in
a component.

### Focus ring

Every interactive element gets a visible focus state:
`tw:focus-visible:ring-2 tw:focus-visible:ring-{state}-medium`, where `{state}` is
`brand` by default, or the field's validation state (`success`/`danger`/...) when it
has one. Prefer `focus-visible:` over plain `focus:` so the ring only shows for
keyboard focus, not on every mouse click. Add `tw:focus-visible:ring-offset-2` when
the element sits directly on a plain background (buttons, checkboxes) so the ring
doesn't touch the control; omit the offset (or use `ring-offset-0`) when the element
already has its own border/shadow chrome (inputs, selects) so the ring hugs it.

### Z-index

| Layer | Utility | Use for |
|---|---|---|
| Sticky in-flow chrome | `tw:z-10` | Sticky header/toolbar, loading skeleton overlay within a component |
| Dropdown / context menu panel | `tw:z-30` | Floating panel anchored to a trigger |
| Slide-over / drawer | `tw:z-40` | Panel covering part of the viewport from an edge |
| Tooltip / toast / standalone floating menu | `tw:z-50` | Must always render above everything else on the page |

Pick the closest matching layer above — don't invent an in-between value.

## Responsive

Components and pages must work on desktop, tablet, and mobile — design and build
with all three in mind, not desktop-only. Two breakpoints are in active use today:

- **`tw:lg:`** (1024px) — the main structural breakpoint so far: switch between a
  stacked layout and the table/toolbar layout.
- **`tw:sm:`** (640px) — minor content swap (shorten a label, show/hide a short
  aside).

These aren't an exhaustive set — add `tw:md:` (or others) whenever a viewport range
needs its own adjustment instead of leaving it to fall back on a neighboring
breakpoint's styles.
