import { useState } from "react";
import { ShieldCheck } from "lucide-react";

export function SafeImage({ src, alt, className = "", wrapperClassName = "" }) {
  const [status, setStatus] = useState("loading");

  if (status === "error" || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-slate-900 text-slate-300 ${wrapperClassName} ${className}`}
      >
        <ShieldCheck className="mb-2 h-10 w-10 text-slate-400" />
        <span className="text-xs font-medium uppercase tracking-wide">Visual Unavailable</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-200/40 ${wrapperClassName}`}>
      {status === "loading" && (
        <div className="absolute inset-0 animate-pulse bg-slate-300/30" aria-hidden="true" />
      )}
      <img
        src={src}
        alt={alt}
        loading="eager"
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        className={`transition-opacity duration-300 ${status === "loaded" ? "opacity-100" : "opacity-0"} ${className}`}
      />
    </div>
  );
}
