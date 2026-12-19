// src/pages/Dashboard/PipelinePanel.tsx
import type { LeadsByStatus } from "@/services/statsService";

interface PipelinePanelProps {
  data: LeadsByStatus[];
  engagementRate: number;
  conversionRate: number;
}

const STAGES: { key: string; label: string; hint: string; color: string }[] = [
  { key: "new", label: "New", hint: "Awaiting first reply", color: "bg-brand-500" },
  { key: "contacted", label: "Contacted", hint: "In conversation", color: "bg-sky-500" },
  { key: "in_progress", label: "In Progress", hint: "Quote / scoping", color: "bg-amber-500" },
  { key: "closed", label: "Closed", hint: "Won or archived", color: "bg-slate-400" },
];

export default function PipelinePanel({
  data,
  engagementRate,
  conversionRate,
}: PipelinePanelProps) {
  const total = data.reduce((sum, s) => sum + s.count, 0);
  const max = Math.max(...data.map((s) => s.count), 1);

  return (
    <div className="flex h-full flex-col rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-gray-900">Lead Pipeline</h2>
        <p className="mt-0.5 text-xs text-gray-400">
          Where every enquiry currently sits
        </p>
      </div>

      <div className="space-y-3.5">
        {STAGES.map((stage) => {
          const count = data.find((s) => s.status === stage.key)?.count ?? 0;
          const pct = total > 0 ? Math.round((count / total) * 100) : 0;
          return (
            <div key={stage.key}>
              <div className="mb-1.5 flex items-baseline justify-between gap-2">
                <span className="text-sm font-medium text-gray-700">
                  {stage.label}
                  <span className="ml-1.5 text-xs font-normal text-gray-400">
                    {stage.hint}
                  </span>
                </span>
                <span className="text-sm font-semibold tabular-nums text-gray-900">
                  {count}
                  <span className="ml-1 text-xs font-normal text-gray-400">
                    {pct}%
                  </span>
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                <div
                  className={`h-full rounded-full ${stage.color} transition-all duration-700 ease-out`}
                  style={{ width: `${Math.max((count / max) * 100, count > 0 ? 6 : 0)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-auto grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">
        <div>
          <p className="text-xs text-gray-400">Engagement rate</p>
          <p className="mt-0.5 text-xl font-bold text-gray-900">
            {engagementRate}%
          </p>
          <p className="text-[11px] text-gray-400">leads moved past “new”</p>
        </div>
        <div>
          <p className="text-xs text-gray-400">Visitor → lead</p>
          <p className="mt-0.5 text-xl font-bold text-gray-900">
            {conversionRate}%
          </p>
          <p className="text-[11px] text-gray-400">last 30 days</p>
        </div>
      </div>
    </div>
  );
}
