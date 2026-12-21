import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  fireClickTag,
  fireCookieTags,
  fireHeartbeat,
  fireInputTag,
  firePageTags,
  fireScrollTag,
} from "../tags/fireTags.js";

const SCROLL_MARKS = [25, 50, 75, 100];

export function usePageTags(regionId) {
  const { pathname } = useLocation();

  useEffect(() => {
    firePageTags(pathname, regionId);
    fireCookieTags(pathname, regionId);
    const onConsent = () => {
      firePageTags(pathname, regionId);
      fireCookieTags(pathname, regionId);
    };
    window.addEventListener("ais-consent", onConsent);

    const seen = new Set();
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const depth = height <= 0 ? 100 : Math.round((window.scrollY / height) * 100);
      for (const mark of SCROLL_MARKS) {
        if (depth >= mark && !seen.has(mark)) {
          seen.add(mark);
          fireScrollTag(pathname, regionId, mark);
        }
      }
    };
    const onClick = (event) => {
      const el = event.target.closest("a, button, input, select, textarea, label") || event.target;
      const label = (el.getAttribute?.("aria-label") || el.textContent || el.tagName || "click").trim().slice(0, 80);
      fireClickTag(pathname, regionId, label);
    };
    const onInput = (event) => {
      const el = event.target;
      if (!el || !el.matches || !el.matches("input, select, textarea")) return;
      fireInputTag(pathname, regionId, el.name || el.id || el.type || "field");
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    const onPointer = (event) => {
      const el = event.target.closest?.("a, button, input, select, textarea, label") || event.target;
      const label = (el.getAttribute?.("aria-label") || el.textContent || "pointer").trim().slice(0, 80);
      fireClickTag(pathname, regionId, label);
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("pointerdown", onPointer, true);
    document.addEventListener("focusin", onPointer, true);
    document.addEventListener("change", onInput, true);
    let tick = 0;
    fireHeartbeat(pathname, regionId, tick);
    const beat = setInterval(() => {
      tick += 1;
      fireHeartbeat(pathname, regionId, tick);
    }, 10000);
    onScroll();

    return () => {
      window.removeEventListener("ais-consent", onConsent);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointerdown", onPointer, true);
      document.removeEventListener("focusin", onPointer, true);
      document.removeEventListener("change", onInput, true);
      clearInterval(beat);
    };
  }, [pathname, regionId]);
}
