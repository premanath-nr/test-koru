import { REGIONS } from "./sites.js";

export { REGIONS };

export function regionSlug(id) {
  const region = REGIONS.find((item) => item.id === id);
  return region ? region.locale.toLowerCase() : id;
}

export function regionById(id) {
  const key = (id || "").toLowerCase();
  return REGIONS.find(
    (region) =>
      region.id === key ||
      region.locale.toLowerCase() === key ||
      region.code === key,
  );
}

export function detectRegion() {
  return "us";
}

export function rememberRegion(id) {
  try {
    localStorage.setItem("ais_region", id);
  } catch {
    /* ignore */
  }
}

// "/en-in/catalogue/" -> "/catalogue"; "/en-in" -> "/"
export function regionTail(pathname) {
  return pathname.replace(/^\/[^/]*/, "").replace(/\/+$/, "") || "/";
}

export function regionHref(id, path) {
  const slug = regionSlug(id);
  return path === "/" ? `/${slug}/` : `/${slug}${path}`;
}
