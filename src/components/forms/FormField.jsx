import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export function FormField({
  id,
  label,
  error,
  type = "text",
  theme = "dark",
  registerProps,
  placeholder,
  autoComplete,
  children,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const resolvedType = isPassword ? (showPassword ? "text" : "password") : type;
  const isLight = theme === "light";

  const labelCls = isLight ? "text-slate-700" : "text-zinc-300";
  const inputCls = isLight
    ? "border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:border-slate-600 focus:ring-slate-500/20"
    : "border-zinc-700 bg-zinc-950 text-white placeholder:text-zinc-500 focus:border-red-500 focus:ring-red-500/25";

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className={`block text-xs font-semibold uppercase tracking-[0.12em] ${labelCls}`}>
        {label}
      </label>
      <div className="relative">
        {children ? (
          children
        ) : (
          <input
            id={id}
            type={resolvedType}
            placeholder={placeholder}
            autoComplete={autoComplete}
            aria-invalid={Boolean(error)}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 ${inputCls} ${
              isPassword ? "pr-11" : ""
            } ${error ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20" : ""}`}
            {...registerProps}
          />
        )}
        {isPassword && !children && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className={`absolute inset-y-0 right-2 flex items-center px-2 transition ${
              isLight ? "text-slate-500 hover:text-slate-900" : "text-zinc-400 hover:text-white"
            }`}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="text-xs font-medium text-rose-500">
          {error.message}
        </p>
      )}
    </div>
  );
}
