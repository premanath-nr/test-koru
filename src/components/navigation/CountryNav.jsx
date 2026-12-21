import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { regionHref } from "../../regions.js";
import { deployedAtLabel, getBuildMeta } from "../../utils/formatters.js";

const NAV_STYLES = {
  us: {
    barBg: "bg-sky-950 text-sky-100 border-b border-sky-800/40",
    selectCls: "border-sky-700 bg-sky-900 text-white",
    headerCls: "bg-white/95 border-b border-sky-100 text-slate-900 backdrop-blur-md",
    brandAccent: "text-sky-600",
    badgeCls: "bg-teal-50 text-teal-700 border border-teal-200",
    activeLink: "bg-sky-600 text-white shadow-sm",
    idleLink: "text-slate-600 hover:bg-sky-50 hover:text-sky-900",
    mobileBg: "bg-white border-t border-sky-100",
    mobileBtn: "border-sky-200 bg-sky-50 text-sky-900",
  },
};

export function BuildMeta({ className = "opacity-90" }) {
  const { deployedIso, branch, commitId, commitMessage } = getBuildMeta();
  return (
    <div className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] ${className}`}>
      <span className="rounded bg-white/10 px-2 py-0.5 font-semibold">
        Branch: {branch}
      </span>
      <span className="max-w-[260px] truncate sm:max-w-xs" title={commitMessage}>
        Last commit: {commitMessage}
      </span>
      <span className="rounded bg-white/10 px-2 py-0.5">
        {commitId}
      </span>
      <time className="opacity-85" dateTime={deployedIso}>
        Last deployment {deployedAtLabel(deployedIso)}
      </time>
    </div>
  );
}

export function CountryNav({ region, navItems, logoIcon }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = NAV_STYLES.us;

  return (
    <header className={`sticky top-0 z-40 ${theme.headerCls}`}>
      {/* Top utility strip: Region dropdown + Last deployment time */}
      <div className={theme.barBg}>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <span className="font-semibold">{region.flag} {region.name}</span>
          <BuildMeta />
        </div>
      </div>

      {/* Country Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to={regionHref(region.id, "/")} className="flex items-center gap-2.5 shrink-0">
          {logoIcon}
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-tight">
              {region.brand}
              <span className={theme.brandAccent}>.</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] opacity-65">
              {region.flag} {region.sector} · {region.currency}
            </span>
          </span>
        </Link>

        <nav aria-label={`${region.name} navigation`} className="hidden flex-wrap items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  isActive ? theme.activeLink : theme.idleLink
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className={`hidden rounded-full px-3 py-1 text-[11px] font-semibold sm:inline-block ${theme.badgeCls}`}>
            {region.currency}
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold xl:hidden ${theme.mobileBtn}`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>Menu</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label={`${region.name} mobile navigation`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`overflow-hidden xl:hidden ${theme.mobileBg}`}
          >
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-4 py-4 sm:grid-cols-3 sm:px-6">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                      isActive ? theme.activeLink : theme.idleLink
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
