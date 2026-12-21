import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie, Settings2, ShieldCheck, X } from "lucide-react";
import { applyRegionCookies, readRegionConsent, setCookie, vendorConsentGranted } from "../../utils/cookies.js";
import { useToast } from "./ToastContext.jsx";

const BANNER_THEMES = {
  us: {
    wrap: "border-sky-200 bg-white/95 text-slate-900 shadow-2xl shadow-sky-950/15",
    badge: "bg-sky-50 text-sky-700 border border-sky-200",
    primaryBtn: "bg-sky-600 text-white hover:bg-sky-700",
    secondaryBtn: "border border-slate-300 bg-white text-slate-800 hover:bg-sky-50",
    cardBg: "border-sky-100 bg-sky-50/60",
    toggleOn: "bg-sky-600",
  },
  india: {
    wrap: "border-emerald-200 bg-white/95 text-slate-900 shadow-2xl shadow-emerald-950/15",
    badge: "bg-emerald-50 text-emerald-800 border border-emerald-200",
    primaryBtn: "bg-emerald-600 text-white hover:bg-emerald-700",
    secondaryBtn: "border border-sky-200 bg-white text-sky-900 hover:bg-emerald-50",
    cardBg: "border-emerald-100 bg-emerald-50/50",
    toggleOn: "bg-emerald-600",
  },
};

function buildInitialMap(config, existing) {
  const map = {};
  for (const item of config.cookies) {
    map[item.id] = item.required ? true : Boolean(existing?.choices?.[item.id]);
  }
  return map;
}

export function RegionCookieBanner({ config, forceOpen, onCloseForceOpen }) {
  const { notify } = useToast();
  const [visible, setVisible] = useState(() => !readRegionConsent(config.consentCookieName));
  const [showPrefs, setShowPrefs] = useState(false);
  const [choices, setChoices] = useState(() => buildInitialMap(config, readRegionConsent(config.consentCookieName)));

  const theme = BANNER_THEMES[config.regionId] || BANNER_THEMES.us;

  useEffect(() => {
    const requiredCookie = config.cookies.find((c) => c.required);
    if (requiredCookie) {
      setCookie(requiredCookie.cookieName, requiredCookie.defaultValue, requiredCookie.ttlDays || 14);
    }
  }, [config]);

  const isOpen = visible || forceOpen;

  function closeAll() {
    setVisible(false);
    setShowPrefs(false);
    if (onCloseForceOpen) onCloseForceOpen();
  }

  function handleAcceptAll() {
    const allTrue = {};
    for (const item of config.cookies) allTrue[item.id] = true;
    applyRegionCookies(config, allTrue);
    setChoices(allTrue);
    window.dispatchEvent(new CustomEvent("ais-consent"));
    closeAll();
    notify(`${config.regionId.toUpperCase()} cookies saved (${config.cookies.length} active)`);
  }

  function handleEssentialOnly() {
    const essentialMap = {};
    for (const item of config.cookies) essentialMap[item.id] = Boolean(item.required);
    applyRegionCookies(config, essentialMap);
    setChoices(essentialMap);
    closeAll();
    notify(`Saved essential-only cookies for ${config.regionId.toUpperCase()}`, "info");
  }

  function handleSaveCustom() {
    const saved = applyRegionCookies(config, choices);
    setChoices(saved);
    if (vendorConsentGranted(config.regionId)) window.dispatchEvent(new CustomEvent("ais-consent"));
    closeAll();
    const activeCount = Object.values(saved).filter(Boolean).length;
    notify(`Updated ${config.regionId.toUpperCase()} cookie preferences (${activeCount} enabled)`);
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          aria-label={`${config.regionId.toUpperCase()} cookie consent`}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl"
        >
          <div className={`rounded-3xl border p-5 backdrop-blur-xl sm:p-6 ${theme.wrap}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1.5">
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${theme.badge}`}>
                  <Cookie className="h-3.5 w-3.5" />
                  {config.badge}
                </span>
                <h2 className="font-display text-lg font-bold sm:text-xl">{config.title}</h2>
              </div>
              {forceOpen && (
                <button
                  type="button"
                  onClick={closeAll}
                  aria-label="Close cookie preferences"
                  className="rounded-xl p-1.5 opacity-70 transition hover:opacity-100"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <p className="mt-2 text-xs leading-relaxed opacity-85 sm:text-sm">{config.description}</p>

            {showPrefs && (
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {config.cookies.map((item) => {
                  const checked = item.required ? true : Boolean(choices[item.id]);
                  return (
                    <div key={item.id} className={`flex items-start justify-between gap-3 rounded-2xl border p-3 ${theme.cardBg}`}>
                      <div className="min-w-0">
                        <p className="text-xs font-bold leading-snug">{item.label}</p>
                        <p className="mt-0.5 font-mono text-[10px] opacity-70">Cookie: {item.cookieName}</p>
                        <p className="mt-1 text-[11px] leading-snug opacity-80">{item.purpose}</p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={checked}
                        aria-label={item.label}
                        disabled={item.required}
                        onClick={() => setChoices((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                        className={`relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition ${
                          checked ? theme.toggleOn : "bg-slate-400/40"
                        } ${item.required ? "cursor-not-allowed opacity-70" : "cursor-pointer"}`}
                      >
                        <span
                          className={`block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                            checked ? "translate-x-5" : "translate-x-0.5"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowPrefs((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-4 opacity-85 hover:opacity-100"
              >
                <Settings2 className="h-3.5 w-3.5" />
                {showPrefs ? "Hide Cookie Details" : config.manageLabel}
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleEssentialOnly}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${theme.secondaryBtn}`}
                >
                  {config.essentialOnlyLabel}
                </button>
                {showPrefs ? (
                  <button
                    type="button"
                    onClick={handleSaveCustom}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${theme.primaryBtn}`}
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Save Preferences
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${theme.primaryBtn}`}
                  >
                    {config.acceptAllLabel}
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
