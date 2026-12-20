// src/pages/Leads/LeadModal.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  X,
  Phone,
  Building2,
  Clock,
  MessageSquare,
  FileText,
} from "lucide-react";
import { updateLead } from "@/services/leadService";
import type { Lead } from "@/services/leadService";
import Badge from "@/components/ui/Badge";
import { leadStatusTone, statusLabel } from "@/components/ui/status";
import { useToast } from "@/components/ui/toastContext";

interface LeadModalProps {
  lead: Lead | null;
  onClose: () => void;
  onUpdated: () => void;
}

const statusOptions: Lead["status"][] = [
  "new",
  "contacted",
  "in_progress",
  "closed",
];

export default function LeadModal({ lead, onClose, onUpdated }: LeadModalProps) {
  const [saving, setSaving] = useState(false);
  const { success, error } = useToast();

  if (!lead) return null;

  const handleStatusChange = async (status: Lead["status"]) => {
    if (status === lead.status) return;
    setSaving(true);
    try {
      await updateLead(lead._id, { status });
      success("Status updated", `${lead.name} is now “${statusLabel[status]}”.`);
      onUpdated();
    } catch {
      error("Could not update status", "Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const detailRow = (
    icon: React.ReactNode,
    label: string,
    value: string,
    href?: string,
  ) => (
    <div className="flex items-start gap-3 rounded-lg bg-gray-50 px-3.5 py-3">
      <span className="mt-0.5 text-gray-400">{icon}</span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
          {label}
        </p>
        {href ? (
          <a
            href={href}
            className="block truncate text-sm font-medium text-brand-700 hover:underline"
          >
            {value}
          </a>
        ) : (
          <p className="truncate text-sm text-gray-700">{value}</p>
        )}
      </div>
    </div>
  );

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/40 p-4 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl shadow-gray-900/20 animate-in fade-in zoom-in-95 duration-200"
      >
        <header className="sticky top-0 flex items-start justify-between gap-4 border-b border-gray-100 bg-white px-6 py-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
              {lead.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-base font-semibold text-gray-900">
                {lead.name}
              </h2>
              <p className="truncate text-sm text-gray-500">{lead.email}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
          >
            <X size={18} />
          </button>
        </header>

        <div className="space-y-4 px-6 py-5">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {lead.phone &&
              detailRow(<Phone size={15} />, "Phone", lead.phone, `tel:${lead.phone}`)}
            {lead.company &&
              detailRow(<Building2 size={15} />, "Company", lead.company)}
            {lead.serviceInterest &&
              detailRow(
                <FileText size={15} />,
                "Interested in",
                lead.serviceInterest,
              )}
            {detailRow(
              <Clock size={15} />,
              "Received",
              new Date(lead.createdAt).toLocaleString(),
            )}
          </div>

          <div className="rounded-lg border border-gray-100 px-4 py-3.5">
            <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-gray-400">
              <MessageSquare size={12} />
              Message
            </p>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-gray-700">
              {lead.message}
            </p>
          </div>

          <div className="rounded-lg border border-gray-100 p-4">
            <div className="mb-2.5 flex items-center justify-between">
              <p className="text-sm font-medium text-gray-700">Pipeline status</p>
              <Badge tone={leadStatusTone[lead.status] ?? "slate"} dot>
                {statusLabel[lead.status] ?? lead.status}
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {statusOptions.map((status) => {
                const active = lead.status === status;
                return (
                  <button
                    key={status}
                    disabled={saving}
                    onClick={() => handleStatusChange(status)}
                    className={`rounded-lg border px-2 py-2 text-xs font-semibold transition disabled:opacity-50 ${
                      active
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-gray-200 bg-white text-gray-600 hover:border-brand-300 hover:text-brand-700"
                    }`}
                  >
                    {statusLabel[status]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <footer className="sticky bottom-0 flex justify-end gap-2.5 border-t border-gray-100 bg-white px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Close
          </button>
          <Link
            to={`/quotes?leadId=${lead._id}&name=${encodeURIComponent(lead.name)}&email=${encodeURIComponent(lead.email)}`}
            className="rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            Create Quote
          </Link>
        </footer>
      </div>
    </div>
  );
}
