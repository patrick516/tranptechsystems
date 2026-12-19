// src/pages/Dashboard/QuotesPanel.tsx
import { Link } from "react-router-dom";
import { FileText, ArrowRight } from "lucide-react";
import type { CountByStatus } from "@/services/statsService";

interface QuotesPanelProps {
  data: CountByStatus[];
  total: number;
  winRate: number;
}

const STATUS_META: Record<string, { label: string; dot: string }> = {
  draft: { label: "Draft", dot: "bg-slate-400" },
  sent: { label: "Sent", dot: "bg-sky-500" },
  accepted: { label: "Accepted", dot: "bg-brand-500" },
  rejected: { label: "Rejected", dot: "bg-rose-400" },
};

export default function QuotesPanel({ data, total, winRate }: QuotesPanelProps) {
  const max = Math.max(...data.map((q) => q.count), 1);

  return (
    <div className="flex h-full flex-col rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h2 className="text-sm font-semibold text-gray-900">
            Quotation Health
          </h2>
          <p className="mt-0.5 text-xs text-gray-400">
            {total} quote{total === 1 ? "" : "s"} generated
          </p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
          <FileText size={16} />
        </span>
      </div>

      <div className="space-y-3">
        {data.map((quote) => {
          const meta = STATUS_META[quote.status] ?? {
            label: quote.status,
            dot: "bg-gray-400",
          };
          return (
            <div key={quote.status}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-gray-700">
                  <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
                  {meta.label}
                </span>
                <span className="font-semibold tabular-nums text-gray-900">
                  {quote.count}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
                <div
                  className={`h-full rounded-full ${meta.dot} transition-all duration-700`}
                  style={{
                    width: `${Math.max((quote.count / max) * 100, quote.count > 0 ? 8 : 0)}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 rounded-lg bg-brand-50 px-4 py-3">
        <p className="text-xs font-medium text-brand-700">Win rate</p>
        <p className="mt-0.5 text-2xl font-bold text-brand-800">{winRate}%</p>
        <p className="text-[11px] text-brand-600/80">
          accepted ÷ (accepted + sent)
        </p>
      </div>

      <Link
        to="/quotes"
        className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-md border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition hover:border-brand-300 hover:text-brand-700"
      >
        Manage quotations
        <ArrowRight size={14} />
      </Link>
    </div>
  );
}
