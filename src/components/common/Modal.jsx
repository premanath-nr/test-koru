import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export function Modal({ open, onClose, title, subtitle, theme = "dark", children }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const isLight = theme === "light";

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className={`relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border p-6 shadow-2xl sm:p-8 ${
              isLight
                ? "border-slate-200 bg-white text-slate-900"
                : "border-zinc-700 bg-zinc-950 text-zinc-50"
            }`}
          >
            <div
              className={`flex items-start justify-between gap-4 border-b pb-4 ${
                isLight ? "border-slate-200" : "border-zinc-800"
              }`}
            >
              <div>
                {subtitle && (
                  <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${isLight ? "text-slate-500" : "text-zinc-400"}`}>
                    {subtitle}
                  </p>
                )}
                <h3 id="modal-title" className="font-display mt-1 text-2xl font-semibold">
                  {title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className={`rounded-xl border p-2 transition ${
                  isLight
                    ? "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    : "border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
                }`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-6">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
