/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** True for links that leave the site (http(s) on another origin, mailto). */
export function isExternalHref(href: string): boolean {
  return /^(https?:)?\/\//.test(href) || href.startsWith("mailto:");
}

/** "Dec 2024" + "Present" → "Dec 2024 – Present". */
export function formatPeriod(start: string, end: string): string {
  return start === end ? start : `${start} – ${end}`;
}

/** Pick items from a list by key, preserving the order of `keys` and dropping unknown keys. */
export function pickByKeys<T>(items: readonly T[], keys: readonly string[], keyOf: (item: T) => string): T[] {
  const map = new Map(items.map((item) => [keyOf(item), item] as const));
  return keys.flatMap((key) => {
    const found = map.get(key);
    return found ? [found] : [];
  });
}
