// src/pages/Quotes/index.tsx
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FileText, Plus, Search, RotateCw } from "lucide-react";
import {
  getQuotes,
  createQuote,
  updateQuote,
  deleteQuote,
} from "@/services/quoteService";
import type { Quote, QuoteInput } from "@/services/quoteService";
import QuoteForm from "@/components/forms/QuoteForm";
import QuoteTable from "./QuoteTable";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/toastContext";
import { cn } from "@/lib/utils";

const STATUS_FILTERS = [
  { value: "all", label: "All" },
  { value: "draft", label: "Draft" },
  { value: "sent", label: "Sent" },
  { value: "accepted", label: "Accepted" },
  { value: "rejected", label: "Rejected" },
] as const;

type StatusFilter = (typeof STATUS_FILTERS)[number]["value"];

export default function QuotesPage() {
  const [searchParams] = useSearchParams();
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(
    () => !!searchParams.get("leadId"),
  );
  const [editing, setEditing] = useState<Quote | null>(null);
  const [status, setStatus] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const { success } = useToast();

  const loadQuotes = () => {
    getQuotes()
      .then((data) => {
        setQuotes(data);
        setError("");
      })
      .catch(() => setError("Failed to load quotes"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadQuotes();
  }, []);

  const prefill: Partial<QuoteInput> | undefined = searchParams.get("leadId")
    ? {
        lead: searchParams.get("leadId") || undefined,
        clientName: searchParams.get("name") || "",
        clientEmail: searchParams.get("email") || "",
      }
    : undefined;

  const handleCreate = async (data: QuoteInput) => {
    await createQuote(data);
    setShowForm(false);
    loadQuotes();
    success("Quote created", "The quotation is ready to review and send.");
  };

  const handleUpdate = async (data: QuoteInput) => {
    if (!editing) return;
    await updateQuote(editing._id, data);
    setEditing(null);
    loadQuotes();
    success("Quote updated", "Your changes have been saved.");
  };

  const handleDelete = async (id: string) => {
    await deleteQuote(id);
    loadQuotes();
    success("Quote deleted", "The quotation has been removed.");
  };

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: quotes.length };
    for (const quote of quotes) {
      map[quote.status] = (map[quote.status] ?? 0) + 1;
    }
    return map;
  }, [quotes]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return quotes.filter((quote) => {
      if (status !== "all" && quote.status !== status) return false;
      if (!q) return true;
      return [quote.quoteNumber, quote.clientName, quote.clientEmail, quote.projectTitle]
        .filter(Boolean)
        .some((field) => field!.toLowerCase().includes(q));
    });
  }, [quotes, status, query]);

  const retry = () => {
    setError("");
    setLoading(true);
    loadQuotes();
  };

  return (
    <div>
      <PageHeader
        eyebrow="Sales"
        title="Quotes"
        description="Build quotations from leads, export a PDF and track acceptance."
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
              onClick={() => setShowForm(true)}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-600 px-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
            >
              <Plus size={16} />
              New Quote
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
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search quote #, client, project…"
            aria-label="Search quotes"
            className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-9 pr-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/15"
          />
        </div>
      </div>

      {/* Body */}
      {loading && quotes.length === 0 ? (
        <div className="panel overflow-hidden">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex items-center gap-4 border-b border-gray-100 px-5 py-4 last:border-0"
            >
              <div className="h-3.5 w-24 animate-pulse rounded bg-gray-100" />
              <div className="h-3.5 w-32 animate-pulse rounded bg-gray-50" />
              <div className="h-3.5 flex-1 animate-pulse rounded bg-gray-50" />
              <div className="h-5 w-16 animate-pulse rounded-full bg-gray-100" />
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
            icon={<FileText size={22} />}
            title={quotes.length === 0 ? "No quotes yet" : "No matching quotes"}
            description={
              quotes.length === 0
                ? "Create your first quotation from scratch, or jump straight in from a new lead."
                : "Try a different search term or clear the status filter."
            }
            action={
              quotes.length > 0 ? (
                <button
                  onClick={() => {
                    setQuery("");
                    setStatus("all");
                  }}
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Clear filters
                </button>
              ) : (
                <button
                  onClick={() => setShowForm(true)}
                  className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  Create Quote
                </button>
              )
            }
          />
        </div>
      ) : (
        <QuoteTable
          quotes={filtered}
          onEdit={setEditing}
          onDelete={handleDelete}
          onSent={loadQuotes}
        />
      )}

      {(showForm || editing) && (
        <div
          onClick={() => {
            setShowForm(false);
            setEditing(null);
          }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/40 p-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl shadow-gray-900/20 animate-in fade-in zoom-in-95 duration-200"
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-600">
                  Quotation
                </p>
                <h2 className="text-base font-semibold text-gray-900">
                  {editing ? "Edit Quote" : "New Quote"}
                </h2>
              </div>
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditing(null);
                }}
                aria-label="Close"
                className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <div className="px-6 py-5">
              <QuoteForm
                initialData={
                  editing ? { ...editing, lead: editing.lead?._id } : prefill
                }
                onSubmit={editing ? handleUpdate : handleCreate}
                onCancel={() => {
                  setShowForm(false);
                  setEditing(null);
                }}
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
