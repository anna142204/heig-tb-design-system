/*
 * Shared helpers for reading design tokens straight from the live compiled
 * CSS, used by the Foundations stories (Colors, Typography, ...). Nothing
 * here is hardcoded — every value comes from parsing the actual stylesheet
 * rules the current theme loaded.
 */

// Our compiled CSS is injected as inline <style> tags (webpack style-loader),
// so there's no `href` to filter by — scan every loaded stylesheet and rely
// on an exact selector match to find only the relevant rules.
export function eachStylesheetRules(visit: (rules: CSSRuleList) => boolean): void {
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      if (visit(sheet.cssRules)) return;
    } catch {
      // Cross-origin sheet we can't introspect — skip it.
    }
  }
}

/*
 * Every token Tailwind registers via our `@theme { ... }` block — including
 * Tailwind's own built-in defaults it decided to keep — lands in exactly one
 * place: the FIRST `:root, :host { ... }` rule in the compiled output, with
 * its name internally prefixed (this build's `prefix(tw)` setting renames
 * `--color-x` to `--tw-color-x`, `--text-sm` to `--tw-text-sm`, etc.).
 * Returns the raw (unresolved) declared value for each, keyed by the
 * ORIGINAL unprefixed name.
 */
export function collectRootHostVars(): Map<string, string> {
  const vars = new Map<string, string>();

  const visit = (rules: CSSRuleList): boolean => {
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSStyleRule && /^:root(,\s*:host)?$/.test(rule.selectorText)) {
        for (let i = 0; i < rule.style.length; i++) {
          const prop = rule.style[i];
          if (!prop.startsWith('--tw-')) continue;
          vars.set(`--${prop.slice('--tw-'.length)}`, rule.style.getPropertyValue(prop).trim());
        }
        return true; // first match only — later `:root` rules aren't ours
      }
      if ('cssRules' in rule && (rule as CSSGroupingRule).cssRules) {
        if (visit((rule as CSSGroupingRule).cssRules)) return true;
      }
    }
    return false;
  };

  eachStylesheetRules(visit);

  return vars;
}

export function resolveGlobalValue(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
