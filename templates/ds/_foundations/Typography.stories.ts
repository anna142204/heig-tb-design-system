import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { collectRootHostVars, resolveGlobalValue } from './tokens';

/*
 * Font sizes, weights, line heights and letter spacing — read the same way as
 * Colors.stories.ts: every `--tw-text-*`, `--tw-font-weight-*`, `--tw-leading-*`
 * and `--tw-tracking-*` declared in the compiled stylesheet's first
 * `:root, :host` rule (Tailwind's own generated output from our `@theme {}`
 * block — see ./tokens.ts). Nothing here is hardcoded: names AND values both
 * come from that scan, and each row is rendered as live text at its real
 * resolved size/weight/spacing rather than a static mockup.
 */

function toPx(value: string): number {
  const remMatch = value.match(/^([\d.]+)rem$/);
  if (remMatch) return parseFloat(remMatch[1]) * 16;
  const pxMatch = value.match(/^([\d.]+)px$/);
  if (pxMatch) return parseFloat(pxMatch[1]);
  return Number.POSITIVE_INFINITY; // unparsed (e.g. a calc()) sorts last
}

function collectByPrefix(prefix: string): Array<{ name: string; value: string }> {
  const tokens: Array<{ name: string; value: string }> = [];
  for (const [name, raw] of collectRootHostVars()) {
    if (!name.startsWith(prefix) || name.endsWith('--line-height')) continue;
    tokens.push({ name, value: raw });
  }
  return tokens;
}

function lineHeightFor(sizeName: string): string | null {
  const vars = collectRootHostVars();
  const raw = vars.get(`${sizeName}--line-height`);
  return raw ?? null;
}

function renderFontSizes(): string {
  const sizes = collectByPrefix('--text-').sort((a, b) => toPx(a.value) - toPx(b.value));

  const rows = sizes
    .map(({ name, value }) => {
      const lineHeight = lineHeightFor(name);
      const meta = [value, lineHeight ? `line-height: ${lineHeight}` : null].filter(Boolean).join(' · ');
      return `
        <div style="display:flex;align-items:baseline;gap:16px;padding:10px 12px;border-bottom:1px solid #0000000d;">
          <span style="width:160px;flex-shrink:0;font-family:monospace;font-size:12px;color:#333;">${name}</span>
          <span style="width:180px;flex-shrink:0;font-family:monospace;font-size:11px;color:#888;">${meta}</span>
          <span style="font-size:${value};line-height:${lineHeight ?? 'normal'};color:#111;">Voici un exemple de texte</span>
        </div>`;
    })
    .join('');

  return `<div>${rows}</div>`;
}

function renderFontWeights(): string {
  const weights = collectByPrefix('--font-weight-').sort((a, b) => parseInt(a.value, 10) - parseInt(b.value, 10));

  const rows = weights
    .map(
      ({ name, value }) => `
        <div style="display:flex;align-items:baseline;gap:16px;padding:10px 12px;border-bottom:1px solid #0000000d;">
          <span style="width:160px;flex-shrink:0;font-family:monospace;font-size:12px;color:#333;">${name}</span>
          <span style="width:60px;flex-shrink:0;font-family:monospace;font-size:11px;color:#888;">${value}</span>
          <span style="font-size:16px;font-weight:${value};color:#111;">Voici un exemple de texte</span>
        </div>`,
    )
    .join('');

  return `<div>${rows}</div>`;
}

function renderLineHeights(): string {
  // Standalone leading-* tokens (e.g. `tw:leading-4`) used directly rather
  // than as a text-size's paired `--line-height` — excluded from the sizes
  // table above but real tokens in their own right.
  const vars = collectRootHostVars();
  const pairedNames = new Set(collectByPrefix('--text-').map(t => `${t.name}--line-height`));
  const leadings = Array.from(vars.entries())
    .filter(([name]) => name.startsWith('--leading-') && !pairedNames.has(name))
    .map(([name, value]) => ({ name, value }));

  const rows = leadings
    .map(
      ({ name, value }) => `
        <div style="display:flex;align-items:baseline;gap:16px;padding:10px 12px;border-bottom:1px solid #0000000d;">
          <span style="width:160px;flex-shrink:0;font-family:monospace;font-size:12px;color:#333;">${name}</span>
          <span style="width:80px;flex-shrink:0;font-family:monospace;font-size:11px;color:#888;">${value}</span>
          <span style="display:block;max-width:280px;font-size:14px;line-height:${value};color:#111;border-left:2px solid #0000001a;padding-left:8px;">Voici un exemple de texte permettant de visualiser le rendu sur plusieurs lignes.</span>
        </div>`,
    )
    .join('');

  return `<div>${rows}</div>`;
}

function renderTracking(): string {
  const tracking = collectByPrefix('--tracking-');

  const rows = tracking
    .map(
      ({ name, value }) => `
        <div style="display:flex;align-items:baseline;gap:16px;padding:10px 12px;border-bottom:1px solid #0000000d;">
          <span style="width:160px;flex-shrink:0;font-family:monospace;font-size:12px;color:#333;">${name}</span>
          <span style="width:80px;flex-shrink:0;font-family:monospace;font-size:11px;color:#888;">${value}</span>
          <span style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:${value};color:#111;">Aperçu du texte</span>
        </div>`,
    )
    .join('');

  return `<div>${rows}</div>`;
}

function renderFontFamily(): string {
  // `--font-sans` itself isn't guaranteed to survive Tailwind's usage-based
  // pruning (nothing consumes it via a `tw:font-sans` utility class), so read
  // the actually-rendered stack straight off the page instead.
  const family = getComputedStyle(document.body).fontFamily;
  return `
    <div style="padding:10px 12px;">
      <span style="font-family:monospace;font-size:12px;color:#888;">${family}</span>
      <p style="font-family:${family};font-size:20px;margin:8px 0 0;color:#111;">Voici un exemple de texte</p>
    </div>`;
}

function section(title: string, body: string): string {
  return `
    <h2 style="font-family:sans-serif;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#555;margin:24px 12px 4px;">${title}</h2>
    ${body}`;
}

const meta: Meta = {
  title: 'Foundations/Typography',
};
export default meta;

type Story = StoryObj;

export const FontFamily: Story = {
  name: 'Font family',
  parameters: {
    server: { id: 'typography-font-family', fetchStoryHtml: async () => section('Font family', renderFontFamily()) },
  },
};

export const FontSizes: Story = {
  name: 'Font sizes',
  parameters: {
    server: { id: 'typography-font-sizes', fetchStoryHtml: async () => section('Font sizes', renderFontSizes()) },
  },
};

export const FontWeights: Story = {
  name: 'Font weights',
  parameters: {
    server: { id: 'typography-font-weights', fetchStoryHtml: async () => section('Font weights', renderFontWeights()) },
  },
};

export const LineHeights: Story = {
  name: 'Line heights',
  parameters: {
    server: { id: 'typography-line-heights', fetchStoryHtml: async () => section('Line heights', renderLineHeights()) },
  },
};

export const LetterSpacing: Story = {
  name: 'Letter spacing',
  parameters: {
    server: { id: 'typography-tracking', fetchStoryHtml: async () => section('Letter spacing', renderTracking()) },
  },
};
