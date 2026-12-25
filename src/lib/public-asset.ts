/** Root-absolute in the preview, prefixed when the site is built for GitHub Pages. */
export function publicAsset(path: string) {
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${path.replace(/^\//, "")}`;
}
