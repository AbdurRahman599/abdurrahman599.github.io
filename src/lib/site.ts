/** Canonical origin of the deployed site (GitHub Pages root user site). */
export const SITE_URL = "https://abdurrahman599.github.io";

export const SITE_NAME = "Abdur Rahman";

export const SITE_DESCRIPTION =
  "Abdur Rahman — software engineer building production systems and LLM applications, and researcher in trustworthy, risk-aware AI for chest radiographs. Chattogram, Bangladesh.";

/** Ensure an internal path ends with a slash (matches `trailingSlash: true`). */
export function withTrailingSlash(path: string): string {
  if (path === "" || path === "/") return "/";
  const [pathname = "", rest] = splitHashOrQuery(path);
  const last = pathname.split("/").pop() ?? "";
  const isFile = last.includes(".");
  const normalized = isFile || pathname.endsWith("/") ? pathname : `${pathname}/`;
  return rest ? `${normalized}${rest}` : normalized;
}

function splitHashOrQuery(path: string): [string, string | undefined] {
  const idx = path.search(/[?#]/);
  if (idx === -1) return [path, undefined];
  return [path.slice(0, idx), path.slice(idx)];
}

/** Absolute URL on the canonical origin. */
export function absoluteUrl(path = "/"): string {
  const normalized = withTrailingSlash(path.startsWith("/") ? path : `/${path}`);
  return `${SITE_URL}${normalized}`;
}
