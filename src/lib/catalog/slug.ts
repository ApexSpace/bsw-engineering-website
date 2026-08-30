export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/®/g, "")
    .replace(/&/g, "and")
    .replace(/°/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
