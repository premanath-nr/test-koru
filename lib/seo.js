// Builds robots.txt and sitemaps from the request origin for vite.config.js (dev).
import { REGIONS, regionById, regionHref, regionSlug } from "../src/regions.js";

const XML = '<?xml version="1.0" encoding="UTF-8"?>';
const SITEMAP_NS = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';

function robots(origin) {
  return [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${origin}/sitemap.xml`,
    ...REGIONS.map((r) => `Sitemap: ${origin}/${regionSlug(r.id)}/sitemap.xml`),
    "",
  ].join("\n");
}

function sitemapIndex(origin, lastMod) {
  const entries = [
    ...REGIONS.map(
      (r) =>
        `  <sitemap>\n    <loc>${origin}/${regionSlug(r.id)}/sitemap.xml</loc>\n    <lastmod>${lastMod}</lastmod>\n  </sitemap>`,
    ),
  ];
  return `${XML}\n<sitemapindex ${SITEMAP_NS}>\n${entries.join("\n")}\n</sitemapindex>\n`;
}

// Each region lists its own pages; content differs per region, so no hreflang alternates.
function regionSitemap(origin, region, lastMod) {
  const urls = region.pages.map((page) => {
    const isHome = page.path === "/";
    const isAuth = page.slug === "login" || page.slug === "register";
    const priority = isHome ? "1.0" : isAuth ? "0.4" : "0.8";
    const changefreq = isHome || page.slug === "blog" ? "weekly" : "monthly";
    return [
      "  <url>",
      `    <loc>${origin}${regionHref(region.id, page.path)}</loc>`,
      `    <lastmod>${lastMod}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      "  </url>",
    ].join("\n");
  });
  return `${XML}\n<urlset ${SITEMAP_NS}>\n${urls.join("\n")}\n</urlset>\n`;
}

// kind: "robots" | "index" | "region". Returns null for an unknown region.
export function render({ kind, region, origin }) {
  const lastMod = new Date().toISOString().slice(0, 10);
  const xml = (body) => ({ type: "application/xml; charset=utf-8", body });
  if (kind === "robots") return { type: "text/plain; charset=utf-8", body: robots(origin) };
  if (kind === "index") return xml(sitemapIndex(origin, lastMod));
  const match = regionById(region);
  return match ? xml(regionSitemap(origin, match, lastMod)) : null;
}
