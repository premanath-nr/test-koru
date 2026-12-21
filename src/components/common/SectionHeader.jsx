export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "dark",
  className = "",
}) {
  const isLight = theme === "light";
  const alignCls = align === "center" ? "mx-auto text-center max-w-2xl" : "max-w-2xl";

  return (
    <div className={`${alignCls} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${
            isLight
              ? "bg-emerald-900/10 text-emerald-900 ring-1 ring-emerald-900/15"
              : "bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/25"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display mt-4 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12] ${
          isLight ? "text-emerald-950" : "text-emerald-50"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isLight ? "text-emerald-900/75" : "text-emerald-100/75"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
