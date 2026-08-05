const SKIP_KEYS = ['label', '_snippet'];
const FALSY_VALUES = ['false', '0', '', 'null', null, undefined];

export function twigSource(component: string, args: Record<string, unknown>): string {
  const attrs = Object.entries(args)
    .filter(([key]) => !SKIP_KEYS.includes(key))
    .filter(([, val]) => !FALSY_VALUES.includes(val as string))
    .map(([key, val]) => `${key}="${val}"`)
    .join(' ');

  const label = (args.label as string) ?? 'Libellé';
  const attrsStr = attrs ? ` ${attrs}` : '';
  return `<twig:Ds:${component}${attrsStr}>\n  ${label}\n</twig:Ds:${component}>`;
}

export function docsParams(component: string, args: Record<string, unknown>) {
  return {
    controls: { disable: true },
    docs: { source: { code: twigSource(component, args), language: 'html' } },
  };
}
