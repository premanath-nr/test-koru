import { useForm } from "react-hook-form";
import { Search, X } from "lucide-react";

export function SearchForm({
  value,
  onSearch,
  placeholder = "Search…",
  theme = "dark",
  buttonClass = "",
}) {
  const isLight = theme === "light";
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    values: { query: value || "" },
  });

  function onSubmit(data) {
    onSearch(data.query.trim());
  }

  function handleClear() {
    setValue("query", "");
    onSearch("");
  }

  const resolvedButtonCls =
    buttonClass ||
    (isLight
      ? "bg-slate-900 text-white hover:bg-slate-800"
      : "bg-white text-slate-950 hover:bg-slate-200");

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="w-full">
      <div className="relative flex items-center">
        <Search
          className={`pointer-events-none absolute left-3.5 h-4 w-4 ${
            isLight ? "text-slate-400" : "text-zinc-400"
          }`}
        />
        <input
          type="search"
          aria-label={placeholder}
          placeholder={placeholder}
          className={`w-full rounded-xl border py-2.5 pl-10 pr-24 text-sm outline-none transition focus:ring-2 ${
            isLight
              ? "border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:border-slate-600 focus:ring-slate-500/20"
              : "border-zinc-700 bg-zinc-900 text-white placeholder:text-zinc-500 focus:border-white/40 focus:ring-white/20"
          }`}
          {...register("query", {
            maxLength: { value: 80, message: "Search query must be under 80 characters." },
            onChange: (event) => onSearch(event.target.value),
          })}
        />
        <div className="absolute right-1.5 flex items-center gap-1">
          {value && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
              className={`rounded-lg p-1.5 transition ${
                isLight ? "text-slate-500 hover:bg-slate-100" : "text-zinc-400 hover:bg-zinc-800"
              }`}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="submit"
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${resolvedButtonCls}`}
          >
            Search
          </button>
        </div>
      </div>
      {errors.query && (
        <p role="alert" className="mt-1 text-xs text-rose-500">
          {errors.query.message}
        </p>
      )}
    </form>
  );
}
