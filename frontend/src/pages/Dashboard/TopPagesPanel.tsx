// src/pages/Dashboard/TopPagesPanel.tsx
import { Globe, ExternalLink } from "lucide-react";
import type { TopPage, TopReferrer } from "@/services/analyticsService";

interface TopPagesPanelProps {
  pages: TopPage[];
  referrers: TopReferrer[];
}

const labelFor = (path: string) => {
  if (path === "/") return "Home";
  return path.replace(/^\//, "").replace(/\/$/, "") || "Home";
};

export default function TopPagesPanel({ pages, referrers }: TopPagesPanelProps) {
  const maxViews = Math.max(...pages.map((p) => p.views), 1);

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Top Pages</h2>
            <p className="mt-0.5 text-xs text-gray-400">
              Most viewed in the last 30 days
            </p>
          </div>
          <Globe size={16} className="text-gray-300" />
        </div>

        {pages.length === 0 ? (
          <p className="py-10 text-center text-sm text-gray-500">
            No page views recorded yet.
          </p>
        ) : (
          <ul className="space-y-3">
            {pages.map((page, i) => (
              <li key={page.path}>
                <div className="mb-1 flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="w-4 text-xs font-semibold text-gray-300">
                      {i + 1}
                    </span>
                    <span className="truncate font-medium">
                      {labelFor(page.path)}
                    </span>
                    <span className="truncate text-xs text-gray-400">
                      {page.path}
                    </span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-gray-900">
                    {page.views.toLocaleString()}
                  </span>
                </div>
                <div className="ml-6 h-1.5 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-brand-500 transition-all duration-700"
                    style={{ width: `${(page.views / maxViews) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">
              Traffic Sources
            </h2>
            <p className="mt-0.5 text-xs text-gray-400">
              Where your visitors come from
            </p>
          </div>
          <ExternalLink size={16} className="text-gray-300" />
        </div>

        {referrers.length === 0 ? (
          <p className="py-10 text-center text-sm text-gray-500">
            No referrers captured yet — direct visits are not listed.
          </p>
        ) : (
          <ul className="space-y-2.5">
            {referrers.map((ref) => (
              <li
                key={ref.source}
                className="flex items-center justify-between gap-3 rounded-md border border-gray-100 bg-gray-50/60 px-3 py-2.5 transition hover:border-brand-200 hover:bg-brand-50/40"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-bold uppercase text-brand-700 ring-1 ring-gray-200">
                    {ref.source.slice(0, 2)}
                  </span>
                  <span className="truncate text-sm font-medium text-gray-700">
                    {ref.source}
                  </span>
                </span>
                <span className="shrink-0 text-sm font-semibold tabular-nums text-gray-900">
                  {ref.views.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
