// src/pages/Dashboard/RecentLeadsTable.tsx
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Lead } from "@/services/leadService";

interface RecentLeadsTableProps {
  leads: Lead[];
}

const STATUS_STYLES: Record<string, string> = {
  new: "bg-brand-50 text-brand-700 ring-brand-100",
  contacted: "bg-sky-50 text-sky-700 ring-sky-100",
  in_progress: "bg-amber-50 text-amber-700 ring-amber-100",
  closed: "bg-gray-100 text-gray-600 ring-gray-200",
};

const STATUS_LABELS: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  in_progress: "In Progress",
  closed: "Closed",
};

const timeAgo = (date: string) => {
  const diff = Date.now() - new Date(date).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(date).toLocaleDateString();
};

export default function RecentLeadsTable({ leads }: RecentLeadsTableProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <div>
          <h2 className="text-sm font-semibold text-gray-900">Recent Leads</h2>
          <p className="mt-0.5 text-xs text-gray-400">
            Latest enquiries from the website
          </p>
        </div>
        <Link
          to="/leads"
          className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 transition hover:gap-1.5"
        >
          View all
          <ArrowRight size={14} />
        </Link>
      </div>

      {leads.length === 0 ? (
        <p className="px-5 py-10 text-center text-sm text-gray-500">
          No leads yet — new enquiries land here the moment they&apos;re
          submitted.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-700">
            <thead>
              <tr className="border-b border-gray-100 text-xs uppercase tracking-wide text-gray-400">
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Contact</th>
                <th className="px-5 py-3 font-medium">Interested in</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Received</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr
                  key={lead._id}
                  className="border-b border-gray-50 transition hover:bg-brand-50/40 last:border-0"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                        {lead.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </span>
                      <div>
                        <p className="font-medium text-gray-900">{lead.name}</p>
                        {lead.company && (
                          <p className="text-xs text-gray-400">{lead.company}</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <p className="text-gray-600">{lead.email}</p>
                    {lead.phone && (
                      <p className="text-xs text-gray-400">{lead.phone}</p>
                    )}
                  </td>
                  <td className="max-w-[14rem] px-5 py-3 text-gray-600">
                    <span className="line-clamp-2 text-xs">
                      {lead.serviceInterest || "—"}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${
                        STATUS_STYLES[lead.status] ?? STATUS_STYLES.new
                      }`}
                    >
                      {STATUS_LABELS[lead.status] ?? lead.status}
                    </span>
                  </td>
                  <td
                    className="whitespace-nowrap px-5 py-3 text-right text-xs text-gray-400"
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
    </div>
  );
}
