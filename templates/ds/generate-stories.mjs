#!/usr/bin/env node
/**
 * Generates Storybook stories files from DS component Twig templates.
 *
 * Usage:
 *   node templates/ds/generate-stories.mjs --all              # all components (used by npm run storybook)
 *   node templates/ds/generate-stories.mjs <ComponentName>    # single component
 *   node templates/ds/generate-stories.mjs <ComponentName> --force
 *
 * Icon options and select controls are driven by @options annotations in the Twig:
 *   {% set iconLeft = iconLeft|default(null) %} {# @options null, fa-plus, fa-check #}
 */

import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const argv = process.argv.slice(2);
const all = argv.includes('--all');
const force = argv.includes('--force') || all;
const componentName = argv.find(a => !a.startsWith('--'));

if (!all && !componentName) {
  console.error('Usage: node templates/ds/generate-stories.mjs (--all | <ComponentName>) [--force]');
  process.exit(1);
}

// ── Parsing ───────────────────────────────────────────────────────────────────

function findMatchingBrace(str, start) {
  let depth = 0;
  for (let i = start; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') {
      if (--depth === 0) return i;
    }
  }
  return -1;
}

function parseBooleanProps(twig) {
  const props = new Set();
  const re = /\{%-?\s*set\s+(\w+)\s*=\s*\(\s*\w+\|default\(false\)\s*\)\s*in\s*\[true/g;
  let m;
  while ((m = re.exec(twig))) props.add(m[1]);
  return props;
}

function parseStringProps(twig, boolProps) {
  const props = {};
  const re = /\{%-?\s*set\s+(\w+)\s*=\s*\w+\|default\(([^)]+)\)\s*-?%\}/g;
  let m;
  while ((m = re.exec(twig))) {
    const [, name, rawDefault] = m;
    if (boolProps.has(name)) continue;
    if (rawDefault.includes('random(') || rawDefault.includes(' ~ ')) continue;
    const val = rawDefault.trim().replace(/^['"]|['"]$/g, '');
    props[name] = val === 'null' ? null : val;
  }
  return props;
}

function parseOptionsAnnotations(twig) {
  const options = {};
  const re = /\{%-?\s*set\s+(\w+)\s*=[^%]+%\}[^\n]*\{#\s*@options\s+([^#]+)#\}/g;
  let m;
  while ((m = re.exec(twig))) {
    const [, name, rawOptions] = m;
    options[name] = rawOptions.split(',').map(o => {
      const v = o.trim();
      return v === 'null' ? null : v;
    });
  }
  return options;
}

function parseCva(twig) {
  const idx = twig.indexOf('variants: {');
  if (idx === -1) return { variants: {}, defaults: {} };

  const outerStart = twig.indexOf('{', idx + 'variants'.length);
  const outerEnd = findMatchingBrace(twig, outerStart);
  if (outerEnd === -1) return { variants: {}, defaults: {} };

  const block = twig.slice(outerStart + 1, outerEnd);
  const variants = {};
  let pos = 0;

  while (pos < block.length) {
    const keyMatch = /(\w+):\s*\{/.exec(block.slice(pos));
    if (!keyMatch) break;

    const keyName = keyMatch[1];
    const innerStart = pos + keyMatch.index + keyMatch[0].lastIndexOf('{');
    const innerEnd = findMatchingBrace(block, innerStart);
    if (innerEnd === -1) break;

    const inner = block.slice(innerStart + 1, innerEnd);
    const options = [...inner.matchAll(/(\w+):\s*'/g)].map(m => m[1]);
    const isBoolVariant = options.length > 0 && options.every(o => o === 'true' || o === 'false');

    if (!isBoolVariant && options.length > 0) variants[keyName] = options;

    pos = innerEnd + 1;
  }

  const defaults = {};
  const defBlock = twig.match(/default_variant:\s*\{([^}]+)\}/)?.[1] ?? '';
  for (const [, k, v] of defBlock.matchAll(/(\w+):\s*['"]([^'"]+)['"]/g)) {
    defaults[k] = v;
  }

  return { variants, defaults };
}

// ── Code generation ───────────────────────────────────────────────────────────

function toPascalCase(str) {
  return str.split(/[-_]/).map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('');
}

function serializeOptions(options) {
  return options.map(o => (o === null ? 'null' : `'${o}'`)).join(', ');
}

function buildArgTypes(variants, stringProps, boolProps, annotatedOptions) {
  const lines = [];

  for (const [key, options] of Object.entries(variants)) {
    lines.push(`    ${key}: { control: 'select', options: [${options.map(o => `'${o}'`).join(', ')}] },`);
  }

  for (const [name, defaultVal] of Object.entries(stringProps)) {
    if (variants[name]) continue;
    if (annotatedOptions[name]) {
      lines.push(`    ${name}: { control: 'select', options: [${serializeOptions(annotatedOptions[name])}] },`);
    } else if (defaultVal === null && name.toLowerCase().includes('icon')) {
      lines.push(`    ${name}: { control: 'select', options: [null] }, // TODO: add @options annotation in the twig`);
    } else {
      lines.push(`    ${name}: { control: 'text' },`);
    }
  }

  for (const name of boolProps) {
    lines.push(`    ${name}: { control: 'boolean' },`);
  }

  lines.push(`    _snippet: { table: { disable: true } },`);
  return lines.join('\n');
}

function buildStories(componentName, variants, defaults) {
  const stories = [];
  const usedNames = new Set(['Default']);

  const defaultInlineArgs = Object.entries(defaults)
    .map(([k, v]) => `${k}: '${v}'`)
    .join(', ');

  const defaultArgs = defaultInlineArgs ? `${defaultInlineArgs}, _snippet: 'true'` : `_snippet: 'true'`;
  stories.push(
    `export const Default: Story = {
  tags: ['!autodocs'],
  args: { ${defaultArgs} },
};`,
  );

  for (const [variantKey, options] of Object.entries(variants)) {
    for (const option of options) {
      if (option === 'default') continue;

      let storyName = toPascalCase(option);
      if (usedNames.has(storyName)) storyName = toPascalCase(variantKey) + storyName;
      usedNames.add(storyName);

      const storyArgs = {
        [variantKey]: option,
        ...Object.fromEntries(Object.entries(defaults).filter(([k]) => k !== variantKey)),
      };
      const inlineArgs = Object.entries(storyArgs)
        .map(([k, v]) => `${k}: '${v}'`)
        .join(', ');

      stories.push(
        `export const ${storyName}: Story = {
  tags: ['!dev'],
  parameters: docsParams('${componentName}', { ${inlineArgs} }),
  args: { ${inlineArgs} },
};`,
      );
    }
  }

  return stories.join('\n\n');
}

// ── Runner ────────────────────────────────────────────────────────────────────

function generate(name) {
  const twigPath = join(__dirname, name, `${name}.html.twig`);
  const storiesPath = join(__dirname, name, `${name}.stories.ts`);

  if (!existsSync(twigPath)) {
    console.error(`  Twig file not found: ${twigPath}`);
    return false;
  }
  if (existsSync(storiesPath) && !force) {
    console.error(`  Already exists: ${storiesPath} (use --force to overwrite)`);
    return false;
  }

  const twig = readFileSync(twigPath, 'utf-8');
  const boolProps = parseBooleanProps(twig);
  const stringProps = parseStringProps(twig, boolProps);
  const { variants, defaults } = parseCva(twig);
  const annotatedOptions = parseOptionsAnnotations(twig);

  const output = `import type { Meta, StoryObj } from '@storybook/server-webpack5';
import { docsParams } from '../storybook';

const meta: Meta = {
  title: 'DS/${name}',
  tags: ['autodocs'],
  parameters: {
    server: { id: '${name}' },
  },
  argTypes: {
${buildArgTypes(variants, stringProps, boolProps, annotatedOptions)}
  },
};

export default meta;
type Story = StoryObj;

${buildStories(name, variants, defaults)}
`;

  writeFileSync(storiesPath, output);
  return true;
}

// ── Main ─────────────────────────────────────────────────────────────────────

if (all) {
  const components = readdirSync(__dirname).filter(entry =>
    statSync(join(__dirname, entry)).isDirectory() &&
    existsSync(join(__dirname, entry, `${entry}.html.twig`)),
  );

  let count = 0;
  for (const name of components) {
    if (generate(name)) {
      console.log(`  ✓ ${name}`);
      count++;
    }
  }
  console.log(`Generated ${count}/${components.length} stories.`);
} else {
  if (generate(componentName)) {
    console.log(`Generated: ${join(__dirname, componentName, `${componentName}.stories.ts`)}`);
  }
}
