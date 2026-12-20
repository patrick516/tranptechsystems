// src/pages/Quotes/QuoteTable.tsx
import { useState } from "react";
import { openQuotePdf, sendQuoteEmail } from "@/services/quoteService";
import type { Quote } from "@/services/quoteService";
import Badge from "@/components/ui/Badge";
import { quoteStatusTone, statusLabel } from "@/components/ui/status";
import { useToast } from "@/components/ui/toastContext";
import { useConfirm } from "@/components/ui/confirmContext";

interface QuoteTableProps {
  quotes: Quote[];
  onEdit: (quote: Quote) => void;
  onDelete: (id: string) => void | Promise<void>;
  onSent: () => void;
}

export default function QuoteTable({
  quotes,
  onEdit,
  onDelete,
  onSent,
}: QuoteTableProps) {
  const [sendingId, setSendingId] = useState<string | null>(null);
  const { success, error } = useToast();
  const confirm = useConfirm();

  const handleSend = async (quote: Quote) => {
    setSendingId(quote._id);
    try {
      await sendQuoteEmail(quote._id);
      success("Quote sent", `${quote.quoteNumber} emailed to ${quote.clientName}.`);
      onSent();
    } catch {
      error("Send failed", "Check the Brevo (email) settings and try again.");
    } finally {
      setSendingId(null);
    }
  };

  const handleDelete = async (quote: Quote) => {
    const ok = await confirm({
      title: "Delete this quote?",
      description: `${quote.quoteNumber} for ${quote.clientName} will be permanently removed.`,
      confirmLabel: "Delete quote",
      destructive: true,
    });
    if (ok) await onDelete(quote._id);
  };

  return (
    <div className="panel overflow-x-auto">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50/70 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
            <th className="px-5 py-3">Quote #</th>
            <th className="px-5 py-3">Client</th>
            <th className="px-5 py-3">Project</th>
            <th className="px-5 py-3">Total</th>
            <th className="px-5 py-3">Status</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {quotes.map((quote) => (
            <tr
              key={quote._id}
              className="border-b border-gray-50 transition last:border-0 hover:bg-brand-50/40"
            >
              <td className="px-5 py-3.5 font-semibold text-gray-900">
                {quote.quoteNumber}
              </td>
              <td className="px-5 py-3.5">
                <p className="font-medium text-gray-800">{quote.clientName}</p>
                {quote.clientEmail && (
                  <p className="truncate text-xs text-gray-500">
                    {quote.clientEmail}
                  </p>
                )}
              </td>
              <td className="max-w-[14rem] px-5 py-3.5 text-gray-600">
                <span className="line-clamp-2">{quote.projectTitle}</span>
              </td>
              <td className="whitespace-nowrap px-5 py-3.5 font-medium text-gray-900">
                {quote.currency} {quote.total.toLocaleString()}
              </td>
              <td className="px-5 py-3.5">
                <Badge tone={quoteStatusTone[quote.status] ?? "slate"} dot>
                  {statusLabel[quote.status] ?? quote.status}
                </Badge>
              </td>
              <td className="whitespace-nowrap px-5 py-3.5 text-right">
                <div className="inline-flex items-center gap-1">
                  <button
                    onClick={() => handleSend(quote)}
                    disabled={sendingId === quote._id || !quote.clientEmail}
                    title={
                      quote.clientEmail
                        ? "Email this quote to the client"
                        : "No client email on this quote"
                    }
                    className="rounded-lg px-2.5 py-1.5 text-[13px] font-semibold text-brand-700 transition hover:bg-brand-50 disabled:opacity-40 disabled:hover:bg-transparent"
                  >
                    {sendingId === quote._id ? "Sending…" : "Send"}
                  </button>
                  <button
                    onClick={() => openQuotePdf(quote._id)}
                    title="Open PDF"
                    className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
                  >
                    PDF
                  </button>
                  <button
                    onClick={() => onEdit(quote)}
                    title="Edit quote"
                    className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(quote)}
                    title="Delete quote"
                    className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-rose-600 transition hover:bg-rose-50"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
