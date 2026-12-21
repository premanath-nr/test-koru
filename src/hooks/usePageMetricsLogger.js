import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function readActiveCookies() {
  if (typeof document === "undefined" || !document.cookie) return [];
  return document.cookie
    .split("; ")
    .filter(Boolean)
    .map((entry) => decodeURIComponent(entry.split("=")[0]));
}

export function usePageMetricsLogger({ regionId, currency, pageCount = 0 }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      const allElements = Array.from(document.getElementsByTagName("*"));
      const counts = {};
      for (const el of allElements) {
        const tag = el.tagName.toLowerCase();
        counts[tag] = (counts[tag] || 0) + 1;
      }

      const activeCookies = readActiveCookies();
      const totalTags = allElements.length;
      const metrics = {
        region: regionId,
        path: pathname,
        title: document.title,
        currency: currency || "GLOBAL",
        totalDomTags: totalTags,
        uniqueTagTypes: Object.keys(counts).length,
        links: counts.a || 0,
        buttons: counts.button || 0,
        images: counts.img || 0,
        forms: counts.form || 0,
        inputs: (counts.input || 0) + (counts.select || 0) + (counts.textarea || 0),
        metaTags: counts.meta || 0,
        scriptTags: counts.script || 0,
        regionPages: pageCount,
        activeCookiesCount: activeCookies.length,
        activeCookies,
      };

      const topTags = Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 12)
        .map(([tag, count]) => ({ tag, count }));

      const evidence = window.__aisTagEvidence?.page === pathname ? window.__aisTagEvidence.versions : {};
      console.groupCollapsed(
        `[Page Metrics] ${regionId.toUpperCase()} ${pathname} — ${totalTags} DOM tags | ${Object.keys(evidence).length} fired tag versions | ${activeCookies.length} cookies`,
      );
      console.info("Summary:", metrics);
      console.info("Fired tag versions:", evidence);
      console.table(topTags);
      console.groupEnd();
    }, 150);

    return () => clearTimeout(timer);
  }, [pathname, regionId, currency, pageCount]);
}
