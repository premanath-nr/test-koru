import { useEffect } from "react";

export function useDocumentTitle(title, description, regionId = "global", brand = "Global Portal") {
  useEffect(() => {
    document.title = `${title} · ${brand}`;
    document.documentElement.dataset.region = regionId;

    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", description);
    }

    return () => {
      delete document.documentElement.dataset.region;
    };
  }, [title, description, regionId, brand]);
}
