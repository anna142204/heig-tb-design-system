import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { collectRootHostVars, eachStylesheetRules, resolveGlobalValue } from './tokens';

/*
 * Two pages, split by how a token is declared in assets/styles/tailwind.css:
 *   - Primitives — raw scales (brand-000..950, neutral-050..950, success/danger/
 *     warning/info-*, white) declared with a literal color value inside the
 *     `[data-mdb-theme="indip"|"dsi"]` blocks.
 *   - Semantic   — aliases registered inside the `@theme { ... }` block
 *     (heading, body, background, neutral-primary, brand, default-medium, ...),
 *     declared as `var(--color-x)` referencing a primitive above.
 *
 * Both lists come from parsing the live compiled stylesheet — nothing is
 * hardcoded. Scanning is deliberately scoped to two exact, structural markers
 * rather than "every --color-* anywhere in the page": Storybook also loads
 * Flowbite's own bundled theme CSS (a `.dark { --color-brand: ...; --color-
 * cyan: ...; }` block using Tailwind's default palette), which happens to
 * reuse several of the same token names with unrelated values — scanning
 * broadly would silently mix the two design systems together. So:
 *   - Primitives: only rules whose selector is EXACTLY `[data-mdb-theme="indip"]`
 *     or `[data-mdb-theme="dsi"]` — Flowbite never targets that attribute.
 *   - Semantic: only the FIRST `:root, :host { ... }` rule in the file (see
 *     ./tokens.ts) — the one Tailwind itself generates from our `@theme {}`
 *     block, which also happens to include Tailwind's own built-in defaults
 *     (e.g. `--color-white`) declared as a literal, not a `var()` alias —
 *     those are filtered out below since they aren't one of our tokens.
 *
 * Whichever theme is active in the Storybook toolbar ("Theme": indip/dsi, see
 * .storybook/preview.ts) decides what's displayed — this re-resolves on every
 * render, since that decorator runs before this file's fetchStoryHtml.
 */

interface SemanticToken {
  name: string;
  primitiveRef: string;
}

function collectPrimitiveTokens(): string[] {
  const names = new Set<string>();

  eachStylesheetRules(function visit(rules) {
    for (const rule of Array.from(rules)) {
      if (
        rule instanceof CSSStyleRule &&
        (rule.selectorText === '[data-mdb-theme="indip"]' || rule.selectorText === '[data-mdb-theme="dsi"]')
      ) {
        for (let i = 0; i < rule.style.length; i++) {
          const prop = rule.style[i];
          if (prop.startsWith('--color-')) names.add(prop);
        }
      } else if ('cssRules' in rule && (rule as CSSGroupingRule).cssRules) {
        visit((rule as CSSGroupingRule).cssRules);
      }
    }
    return false;
  });

  return Array.from(names).sort();
}

function collectSemanticTokens(): SemanticToken[] {
  const tokens: SemanticToken[] = [];

  for (const [name, raw] of collectRootHostVars()) {
    if (!name.startsWith('--color-')) continue;
    const match = raw.match(/^var\((--[\w-]+)\)$/);
    if (!match) continue; // literal (e.g. Tailwind's own `--color-white`), not one of ours
    tokens.push({ name, primitiveRef: match[1] });
  }

  return tokens.sort((a, b) => a.name.localeCompare(b.name));
}

function tokenFamily(name: string): string {
  return name.replace(/^--color-/, '').split('-')[0];
}

function tokenSortKey(name: string): [number, string] {
  const step = name.match(/-(\d{3})$/)?.[1];
  return step ? [Number(step), name] : [-1, name];
}

function renderTable(names: string[], resolve: (name: string) => string): string {
  const families = Array.from(new Set(names.map(tokenFamily))).sort();

  const familyBlocks = families
    .map(family => {
      const tokenRows = names
        .filter(n => tokenFamily(n) === family)
        .sort((a, b) => {
          const [stepA] = tokenSortKey(a);
          const [stepB] = tokenSortKey(b);
          return stepA - stepB || a.localeCompare(b);
        })
        .map(name => {
          const value = resolve(name) || 'transparent';
          return `
            <div style="display:flex;align-items:center;gap:12px;padding:6px 12px;">
              <span style="width:220px;font-family:monospace;font-size:12px;color:#333;white-space:nowrap;">${name}</span>
              <div style="width:28px;height:28px;border-radius:6px;border:1px solid #0000001a;flex-shrink:0;background:${value};"></div>
              <code style="font-size:11px;color:#666;">${value}</code>
            </div>`;
        })
        .join('');

      if (!tokenRows) return '';

      return `
        <div style="padding:16px 12px 4px;font-family:sans-serif;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#555;">${family}</div>
        ${tokenRows}`;
    })
    .join('');

  return `<div>${familyBlocks}</div>`;
}

function renderPrimitives(): string {
  const names = collectPrimitiveTokens();
  return `<div style="padding:8px;">${renderTable(names, resolveGlobalValue)}</div>`;
}

function renderSemantic(): string {
  const tokens = collectSemanticTokens();
  const byName = new Map(tokens.map(t => [t.name, t]));
  const resolve = (name: string): string => {
    const ref = byName.get(name)?.primitiveRef;
    return ref ? resolveGlobalValue(ref) : '';
  };
  return `<div style="padding:8px;">${renderTable(tokens.map(t => t.name), resolve)}</div>`;
}

const meta: Meta = {
  title: 'Foundations/Colors',
};
export default meta;

type Story = StoryObj;

export const Primitives: Story = {
  parameters: {
    server: { id: 'colors-primitives', fetchStoryHtml: async () => renderPrimitives() },
  },
};

export const Semantic: Story = {
  parameters: {
    server: { id: 'colors-semantic', fetchStoryHtml: async () => renderSemantic() },
  },
};
