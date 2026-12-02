import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ExternalLink, AlertTriangle, X } from "lucide-react";

export const NEW_PORTFOLIO_URL = "https://anikadhikari.flaremine.xyz/";

const POPUP_DELAY_MS = 5000;

/**
 * Persistent top warning bar reminding visitors that this portfolio is outdated
 * and providing a direct redirect button to the new portfolio.
 * Syncs its rendered height to `--banner-height` so fixed headers and scroll
 * offsets adapt seamlessly across all screen sizes without overlapping content.
 */
export function OutdatedBanner() {
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bannerRef.current;
    if (!el) return;

    const updateHeight = () => {
      const height = el.getBoundingClientRect().height;
      document.documentElement.style.setProperty("--banner-height", `${height}px`);
    };

    updateHeight();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateHeight);
      observer.observe(el);
      return () => {
        observer.disconnect();
        document.documentElement.style.removeProperty("--banner-height");
      };
    }

    window.addEventListener("resize", updateHeight);
    return () => {
      window.removeEventListener("resize", updateHeight);
      document.documentElement.style.removeProperty("--banner-height");
    };
  }, []);

  return (
    <div
      ref={bannerRef}
      role="region"
      aria-label="Outdated portfolio notice"
      className="w-full bg-gradient-to-r from-[#dc2626] via-[#ef4444] to-[#dc2626] text-white border-b border-black/25 shadow-[0_4px_20px_rgba(220,38,38,0.45)]"
    >
      <div className="container mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-center">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wide">
          <AlertTriangle className="w-4 h-4 shrink-0 text-amber-200 animate-pulse" aria-hidden="true" />
          <span>This portfolio is outdated. Visit new one here</span>
        </div>

        <a
          href={NEW_PORTFOLIO_URL}
          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950/90 hover:bg-black text-white border border-white/25 px-3 py-1 text-xs sm:text-sm font-bold tracking-wide shadow-sm hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
        >
          <span>visit here</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

/**
 * Global blur-backdrop modal that smoothly appears 5 seconds after load
 * (and 5 seconds after each dismissal) across all routes and scroll positions.
 */
export function OutdatedPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) return;

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, POPUP_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="outdated-popup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="outdated-popup-title"
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md"
        >
          <motion.div
            key="outdated-popup-card"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 14 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border-2 border-red-500/85 bg-[#12070a]/85 backdrop-blur-xl p-7 sm:p-8 text-center shadow-[0_0_60px_rgba(239,68,68,0.35),0_24px_60px_rgba(0,0,0,0.85)]"
          >
            {/* Subtle ambient red glow inside card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-48 rounded-full bg-red-600/20 blur-3xl"
            />

            {/* Close button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close outdated portfolio notice"
              className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full flex items-center justify-center bg-white/5 hover:bg-red-500/25 border border-white/15 hover:border-red-400/60 text-white/80 hover:text-white transition-all duration-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative z-10 flex flex-col items-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/15 border border-red-500/40 text-red-300 text-xs font-bold uppercase tracking-widest mb-5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                </span>
                <span>Notice</span>
              </div>

              <h2
                id="outdated-popup-title"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-snug mb-2"
              >
                This website is outdated
              </h2>

              <p className="text-base sm:text-lg font-medium text-white/85 mb-6">
                please visit my new portfolio 👇
              </p>

              <a
                href={NEW_PORTFOLIO_URL}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-600 hover:from-red-500 hover:via-rose-500 hover:to-red-500 px-6 py-3.5 text-base sm:text-lg font-bold tracking-wide text-white shadow-[0_0_25px_rgba(239,68,68,0.5)] hover:shadow-[0_0_38px_rgba(239,68,68,0.75)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <span>visit new portfolio</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
