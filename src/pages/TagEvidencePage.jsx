import { useMemo, useState } from "react";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { regionHref } from "../regions.js";
import { pageTagVersions } from "../tags/fireTags.js";

const PIN_HASH = "5817ae4948371f9b6b7d94615c0704e6a13ba5a773938351ebd832d0fcdbdf2f";
const UNLOCK_KEY = "ais_metrics_unlock";

async function sha256(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function MultiSelect({ id, label, options, selected, onChange, placeholder }) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("");
  const needle = filter.trim().toLowerCase();
  const shown = options.filter((option) => option.label.toLowerCase().includes(needle));
  const summary = selected.length === 0 ? placeholder : `${selected.length} selected`;

  function toggle(value) {
    onChange(selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value]);
  }

  return (
    <div className="relative min-w-56 flex-1">
      <label className="block text-sm font-medium text-slate-800" htmlFor={id}>
        {label}
      </label>
      <button
        id={id}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="mt-2 flex w-full items-center justify-between rounded-xl border border-slate-300 bg-white px-3 py-2 text-left text-sm"
      >
        <span className="truncate">{summary}</span>
        <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>
      {open ? (
        <div className="absolute z-20 mt-1 w-full rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
          <input
            type="search"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            placeholder={`Search ${label.toLowerCase()}`}
            aria-label={`Search ${label}`}
            className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
          />
          <div className="mt-2 flex gap-2 text-xs">
            <button type="button" className="text-sky-700" onClick={() => onChange(options.map((option) => option.value))}>
              All
            </button>
            <button type="button" className="text-slate-600" onClick={() => onChange([])}>
              Clear
            </button>
          </div>
          <ul className="mt-2 max-h-56 overflow-auto">
            {shown.map((option) => (
              <li key={option.value}>
                <label className="flex cursor-pointer items-start gap-2 rounded-lg px-1 py-1.5 text-sm hover:bg-slate-50">
                  <input
                    type="checkbox"
                    className="mt-0.5"
                    checked={selected.includes(option.value)}
                    onChange={() => toggle(option.value)}
                  />
                  <span>{option.label}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function PageVersionTable({ pages }) {
  const [query, setQuery] = useState("");
  const [pageFilter, setPageFilter] = useState([]);
  const [tagFilter, setTagFilter] = useState([]);
  const catalog = useMemo(
    () =>
      pages.map((page) => ({
        ...page,
        rows: pageTagVersions(page.path, "us"),
      })),
    [pages],
  );
  const tagNames = useMemo(() => {
    const names = new Set();
    for (const page of catalog) for (const row of page.rows) names.add(row.tag);
    return [...names].sort();
  }, [catalog]);
  const needle = query.trim().toLowerCase();
  const visible = catalog
    .map((page) => ({
      ...page,
      rows: page.rows.filter((row) => {
        if (pageFilter.length > 0 && !pageFilter.includes(page.path)) return false;
        if (tagFilter.length > 0 && !tagFilter.includes(row.tag)) return false;
        if (!needle) return true;
        return `${page.title} ${page.path} ${row.tag} ${row.version} ${row.kind}`.toLowerCase().includes(needle);
      }),
    }))
    .filter((page) => page.rows.length > 0);
  const matchCount = visible.reduce((sum, page) => sum + page.rows.length, 0);

  return (
    <div className="mt-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
        <div className="flex-1">
          <label className="block text-sm font-medium text-slate-800" htmlFor="metrics-search">
            Search tag, version, or page
          </label>
          <input
            id="metrics-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="bing-ads, 2.0.8, /en-us/services"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
        </div>
        <MultiSelect
          id="metrics-pages"
          label="Pages"
          placeholder="All pages"
          options={pages.map((page) => ({ value: page.path, label: `${page.title} · ${page.path}` }))}
          selected={pageFilter}
          onChange={setPageFilter}
        />
        <MultiSelect
          id="metrics-tags"
          label="Tags"
          placeholder="All tags"
          options={tagNames.map((name) => ({ value: name, label: name }))}
          selected={tagFilter}
          onChange={setTagFilter}
        />
      </div>
      <p className="mt-3 font-mono text-xs text-slate-500">
        {matchCount} tags across {visible.length} pages
      </p>
      <div className="mt-4 space-y-8">
        {visible.map((page) => (
          <section key={page.path}>
            <h2 className="font-display text-lg font-semibold text-slate-950">{page.title}</h2>
            <p className="font-mono text-xs text-slate-500">{page.path}</p>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-600">
                  <tr>
                    <th className="px-3 py-2">Tag</th>
                    <th className="px-3 py-2">Version</th>
                    <th className="px-3 py-2">Kind</th>
                  </tr>
                </thead>
                <tbody>
                  {page.rows.map((row) => (
                    <tr key={`${page.path}-${row.tag}`} className="border-t border-slate-100">
                      <td className="px-3 py-2 font-medium text-slate-900">{row.tag}</td>
                      <td className="px-3 py-2 font-mono text-xs">{row.version}</td>
                      <td className="px-3 py-2">{row.kind}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export function TagEvidencePage({ region }) {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(UNLOCK_KEY) === PIN_HASH);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const pages = region.pages.map((page) => ({
    title: page.title,
    path: regionHref(region.id, page.path),
  }));

  useDocumentTitle("Tag Metric Evidence", "Page-level tag versions.", region.id, region.brand);

  async function unlock(event) {
    event.preventDefault();
    const hash = await sha256(pin.trim());
    if (hash !== PIN_HASH) {
      setError("That PIN does not unlock this page.");
      setPin("");
      return;
    }
    sessionStorage.setItem(UNLOCK_KEY, hash);
    setUnlocked(true);
    setError("");
  }

  if (!unlocked) {
    return (
      <section className="bg-slate-50 py-16">
        <form onSubmit={unlock} className="mx-auto max-w-sm rounded-2xl border border-slate-200 bg-white p-6">
          <h1 className="font-display text-2xl font-semibold text-slate-950">Tag metrics</h1>
          <p className="mt-2 text-sm text-slate-600">Enter the PIN to open page-level tag versions.</p>
          <input
            type="password"
            inputMode="numeric"
            autoComplete="off"
            value={pin}
            onChange={(event) => setPin(event.target.value)}
            aria-label="Metrics PIN"
            className="mt-4 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
          {error ? <p className="mt-2 text-sm text-red-700">{error}</p> : null}
          <button type="submit" className="mt-4 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white">
            Unlock
          </button>
        </form>
      </section>
    );
  }

  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-semibold text-slate-950">Tag metric evidence</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          {region.brand}. Every page is listed with its tags and versions. Search matches a tag name, a version, or a page path.
        </p>
        <PageVersionTable pages={pages} />
      </div>
    </section>
  );
}
