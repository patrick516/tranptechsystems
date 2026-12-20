// src/pages/Leads/index.tsx
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Users, Search, Download, RotateCw } from "lucide-react";
import { getLeads } from "@/services/leadService";
import type { Lead } from "@/services/leadService";
import LeadModal from "./LeadModal";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import Badge from "@/components/ui/Badge";
import { leadStatusTone, statusLabel } from "@/components/ui/status";
import { useToast } from "@/components/ui/toastContext";
import { errorMessage } from "@/lib/apiError";
import { cn } from "@/lib/utils";

const STATUS_FILTERS = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "in_progress", label: "In Progress" },
  { value: "closed", label: "Closed" },
] as const;

const timeAgo = (date: string) => {
  const mins = Math.floor((Date.now() - new Date(date).getTime()) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(date).toLocaleDateString();
};

const downloadCsv = (rows: Lead[]) => {
  const header = [
    "Name",
    "Email",
    "Phone",
    "Company",
    "Service Interest",
    "Status",
    "Received",
    "Message",
  ];
  const escape = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [
    header.map(escape).join(","),
    ...rows.map((l) =>
      [
        l.name,
        l.email,
        l.phone,
        l.company,
        l.serviceInterest,
        l.status,
        new Date(l.createdAt).toISOString(),
        l.message,
      ]
        .map(escape)
        .join(","),
    ),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<Lead | null>(null);
  const [status, setStatus] = useState<(typeof STATUS_FILTERS)[number]["value"]>(
    "all",
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const { success } = useToast();

  // The search box is URL-backed so topbar searches deep-link here (`/leads?q=…`).
  const query = searchParams.get("q") ?? "";
  const updateQuery = (value: string) =>
    setSearchParams(value ? { q: value } : {}, { replace: true });

  const loadLeads = () => {
    getLeads()
      .then(setLeads)
      .catch((err) =>
        setError(errorMessage(err, "Failed to load leads")),
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const handleUpdated = () => {
    loadLeads();
    setSelected(null);
    success("Lead updated", "The pipeline status has been saved.");
  };

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: leads.length };
    for (const lead of leads) {
      map[lead.status] = (map[lead.status] ?? 0) + 1;
    }
    return map;
  }, [leads]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter((lead) => {
      if (status !== "all" && lead.status !== status) return false;
      if (!q) return true;
      return [lead.name, lead.email, lead.company, lead.message, lead.serviceInterest]
        .filter(Boolean)
        .some((field) => field!.toLowerCase().includes(q));
    });
  }, [leads, status, query]);

  const retry = () => {
    setError("");
    setLoading(true);
    loadLeads();
  };

  return (
    <div>
      <PageHeader
        eyebrow="Pipeline"
        title="Leads"
        description="Every enquiry that lands on the website, with status tracking and one-click quoting."
        actions={
          <>
            <button
              onClick={retry}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-gray-300 bg-white px-3.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              <RotateCw size={15} className={cn(loading && "animate-spin")} />
              Refresh
            </button>
            <button
              onClick={() => downloadCsv(filtered)}
              disabled={filtered.length === 0}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-600 px-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-50"
            >
              <Download size={15} />
              Export CSV
            </button>
          </>
        }
      />

      {/* Toolbar */}
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5 rounded-lg border border-gray-200 bg-white p-1">
          {STATUS_FILTERS.map((filter) => {
            const active = status === filter.value;
            return (
              <button
                key={filter.value}
                onClick={() => setStatus(filter.value)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-[13px] font-medium transition",
                  active
                    ? "bg-brand-600 text-white shadow-sm"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                )}
              >
                {filter.label}
                <span
                  className={cn(
                    "ml-1.5 text-[11px] font-semibold",
                    active ? "text-white/75" : "text-gray-400",
                  )}
                >
                  {counts[filter.value] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={query}
            onChange={(e) => updateQuery(e.target.value)}
            placeholder="Search name, email, message…"
            aria-label="Search leads"
            className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-9 pr-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/15"
          />
        </div>
      </div>

      {/* Body */}
      {loading && leads.length === 0 ? (
        <div className="panel overflow-hidden">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="flex items-center gap-4 border-b border-gray-100 px-5 py-4 last:border-0"
            >
              <div className="h-9 w-9 animate-pulse rounded-full bg-gray-100" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-40 animate-pulse rounded bg-gray-100" />
                <div className="h-3 w-64 animate-pulse rounded bg-gray-50" />
              </div>
              <div className="h-5 w-20 animate-pulse rounded-full bg-gray-100" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="panel flex flex-col items-center gap-4 px-6 py-12 text-center">
          <p className="text-sm text-rose-600">{error}</p>
          <button
            onClick={retry}
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Try again
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="panel">
          <EmptyState
            icon={<Users size={22} />}
            title={leads.length === 0 ? "No leads yet" : "No matching leads"}
            description={
              leads.length === 0
                ? "New enquiries from the website will appear here the moment they're submitted."
                : "Try a different search term or clear the status filter."
            }
            action={
              leads.length > 0 ? (
                <button
                  onClick={() => {
                    updateQuery("");
                    setStatus("all");
                  }}
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Clear filters
                </button>
              ) : undefined
            }
          />
        </div>
      ) : (
        <div className="panel overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/70 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-5 py-3">Contact</th>
                <th className="px-5 py-3">Interested in</th>
                <th className="px-5 py-3">Message</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Received</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((lead) => (
                <tr
                  key={lead._id}
                  onClick={() => setSelected(lead)}
                  className="cursor-pointer border-b border-gray-50 transition last:border-0 hover:bg-brand-50/40"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[11px] font-bold text-brand-700">
                        {lead.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-medium text-gray-900">
                          {lead.name}
                        </p>
                        <p className="truncate text-xs text-gray-500">
                          {lead.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-gray-600">
                    <span className="line-clamp-2 max-w-[12rem] text-[13px]">
                      {lead.serviceInterest || "—"}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-gray-600">
                    <span className="line-clamp-2 max-w-[16rem] text-[13px]">
                      {lead.message}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge tone={leadStatusTone[lead.status] ?? "slate"} dot>
                      {statusLabel[lead.status] ?? lead.status}
                    </Badge>
                  </td>
                  <td
                    className="whitespace-nowrap px-5 py-3.5 text-right text-xs text-gray-400"
                    title={new Date(lead.createdAt).toLocaleString()}
                  >
                    {timeAgo(lead.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <LeadModal
        lead={selected}
        onClose={() => setSelected(null)}
        onUpdated={handleUpdated}
      />

    </div>
  );
}
