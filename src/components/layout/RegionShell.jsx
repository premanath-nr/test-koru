import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { usePageMetricsLogger } from "../../hooks/usePageMetricsLogger.js";
import { usePageTags } from "../../hooks/usePageTags.js";
import { regionHref, regionSlug } from "../../regions.js";
import { RegionCookieBanner } from "../common/RegionCookieBanner.jsx";
import { CountryNav } from "../navigation/CountryNav.jsx";

const FOOTER_THEMES = {
  us: "bg-slate-900 text-slate-300 border-t border-sky-900/40",
  india: "bg-emerald-950 text-emerald-100/80 border-t border-emerald-800/40",
};

const CURRENT_YEAR = new Date().getFullYear();

export function RegionShell({ region, navItems, logoIcon, footerNote, cookieConfig, children }) {
  const { pathname } = useLocation();
  const [cookieDrawerOpen, setCookieDrawerOpen] = useState(false);

  usePageMetricsLogger({
    regionId: region.id,
    currency: region.currency,
    pageCount: region.pages.length,
  });
  usePageTags(region.id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  const footerCls = FOOTER_THEMES[region.id] || FOOTER_THEMES.us;

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>

        <CountryNav region={region} navItems={navItems} logoIcon={logoIcon} />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">{children}</AnimatePresence>
        </main>

        <footer className={footerCls}>
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-12">
              <div className="space-y-3 md:col-span-5">
                <div className="flex items-center gap-2.5 text-white">
                  {logoIcon}
                  <span className="font-display text-xl font-bold">{region.brand}</span>
                </div>
                <p className="text-sm leading-relaxed opacity-80">{footerNote}</p>
                <p className="font-mono text-xs opacity-65">
                  {region.flag} {region.name} · Currency: {region.currency} · {region.sector}
                </p>
              </div>

              <div className="md:col-span-5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
                  {region.name} Navigation
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                  {navItems.map((item) => (
                    <Link key={item.to} to={item.to} className="transition hover:text-white">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/90">Privacy</h3>
                <ul className="mt-4 space-y-2 text-sm">
                  <li>
                    <Link to={regionHref(region.id, "/metrics")} className="transition hover:text-white">
                      Tag metrics
                    </Link>
                  </li>
                  <li>
                    <a href={`/${regionSlug(region.id)}/sitemap.xml`} className="transition hover:text-white">
                      Region Sitemap
                    </a>
                  </li>
                  <li>
                    <a href="/robots.txt" className="transition hover:text-white">
                      Robots.txt
                    </a>
                  </li>
                  {cookieConfig && (
                    <li>
                      <button
                        type="button"
                        onClick={() => setCookieDrawerOpen(true)}
                        className="text-left underline underline-offset-4 transition hover:text-white"
                      >
                        Cookie Settings
                      </button>
                    </li>
                  )}
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs opacity-65 sm:flex-row">
              <p>© {CURRENT_YEAR} {region.brand}. Static frontend demonstration with isolated regional mock data.</p>
              <p>Locale: {region.locale}</p>
            </div>
          </div>
        </footer>

        {cookieConfig && (
          <RegionCookieBanner
            key={cookieConfig.regionId}
            config={cookieConfig}
            forceOpen={cookieDrawerOpen}
            onCloseForceOpen={() => setCookieDrawerOpen(false)}
          />
        )}
      </div>
    </MotionConfig>
  );
}
