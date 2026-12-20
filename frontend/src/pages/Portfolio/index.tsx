// src/pages/Portfolio/index.tsx
import { useEffect, useMemo, useState } from "react";
import { FolderKanban, Plus, Search, RotateCw } from "lucide-react";
import {
  getPortfoliosAdmin,
  createPortfolio,
  updatePortfolio,
  deletePortfolio,
} from "@/services/portfolioService";
import type { Portfolio, PortfolioInput } from "@/services/portfolioService";
import PortfolioForm from "@/components/forms/PortfolioForm";
import PortfolioTable from "./PortfolioTable";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/toastContext";
import { errorMessage } from "@/lib/apiError";
import { useConfirm } from "@/components/ui/confirmContext";
import { cn } from "@/lib/utils";

const FILTERS = [
  { value: "all", label: "All" },
  { value: "published", label: "Published" },
  { value: "draft", label: "Unpublished" },
  { value: "featured", label: "Featured" },
] as const;

type Filter = (typeof FILTERS)[number]["value"];

export default function PortfolioPage() {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Portfolio | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const { success, error: toastError } = useToast();
  const confirm = useConfirm();

  const loadPortfolios = () => {
    getPortfoliosAdmin()
      .then((data) => {
        setPortfolios(data);
        setError("");
      })
      .catch((err) =>
        setError(errorMessage(err, "Failed to load portfolio items")),
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadPortfolios();
  }, []);

  const handleCreate = async (data: PortfolioInput) => {
    await createPortfolio(data);
    setShowForm(false);
    loadPortfolios();
    success("Project added", "It is now available in the portfolio manager.");
  };

  const handleUpdate = async (data: PortfolioInput) => {
    if (!editing) return;
    await updatePortfolio(editing._id, data);
    setEditing(null);
    loadPortfolios();
    success("Project updated", "Your changes have been saved.");
  };

  const handleDelete = async (item: Portfolio) => {
    const ok = await confirm({
      title: "Delete this project?",
      description: `“${item.title}” will be removed from the portfolio permanently.`,
      confirmLabel: "Delete project",
      destructive: true,
    });
    if (!ok) return;
    try {
      await deletePortfolio(item._id);
      loadPortfolios();
      success("Project deleted", "The portfolio item has been removed.");
    } catch (err) {
      toastError("Delete failed", errorMessage(err, "Please try again."));
    }
  };

  const counts = useMemo(() => {
    const map: Record<string, number> = {
      all: portfolios.length,
      published: portfolios.filter((p) => p.published).length,
      draft: portfolios.filter((p) => !p.published).length,
      featured: portfolios.filter((p) => p.featured).length,
    };
    return map;
  }, [portfolios]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return portfolios.filter((item) => {
      if (filter === "published" && !item.published) return false;
      if (filter === "draft" && item.published) return false;
      if (filter === "featured" && !item.featured) return false;
      if (!q) return true;
      return [item.title, item.category, item.description, ...(item.techStack ?? [])]
        .filter(Boolean)
        .some((field) => field!.toLowerCase().includes(q));
    });
  }, [portfolios, filter, query]);

  const retry = () => {
    setError("");
    setLoading(true);
    loadPortfolios();
  };

  return (
    <div>
      <PageHeader
        eyebrow="Showcase"
        title="Portfolio"
        description="Manage the case studies shown on the public website."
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
              Add Project
            </button>
          </>
        }
      />

      {/* Toolbar */}
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5 rounded-lg border border-gray-200 bg-white p-1">
          {FILTERS.map((f) => {
            const active = filter === f.value;
            return (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-[13px] font-medium transition",
                  active
                    ? "bg-brand-600 text-white shadow-sm"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                )}
              >
                {f.label}
                <span
                  className={cn(
                    "ml-1.5 text-[11px] font-semibold",
                    active ? "text-white/75" : "text-gray-400",
                  )}
                >
                  {counts[f.value] ?? 0}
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
            placeholder="Search title, category, stack…"
            aria-label="Search portfolio"
            className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-9 pr-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/15"
          />
        </div>
      </div>

      {/* Body */}
      {loading && portfolios.length === 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-gray-100 bg-white"
            >
              <div className="h-36 animate-pulse bg-gray-100" />
              <div className="space-y-2 p-4">
                <div className="h-3.5 w-2/3 animate-pulse rounded bg-gray-100" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-gray-50" />
              </div>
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
            icon={<FolderKanban size={22} />}
            title={
              portfolios.length === 0 ? "No projects yet" : "No matching projects"
            }
            description={
              portfolios.length === 0
                ? "Add your first case study to start filling the public portfolio grid."
                : "Try a different search term or clear the filter."
            }
            action={
              portfolios.length > 0 ? (
                <button
                  onClick={() => {
                    setQuery("");
                    setFilter("all");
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
                  Add Project
                </button>
              )
            }
          />
        </div>
      ) : (
        <PortfolioTable
          portfolios={filtered}
          onEdit={setEditing}
          onDelete={handleDelete}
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
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl shadow-gray-900/20 animate-in fade-in zoom-in-95 duration-200"
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-600">
                  Portfolio
                </p>
                <h2 className="text-base font-semibold text-gray-900">
                  {editing ? "Edit Project" : "Add Project"}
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
              <PortfolioForm
                initialData={editing ?? undefined}
                onSubmit={editing ? handleUpdate : handleCreate}
                onCancel={() => {
                  setShowForm(false);
                  setEditing(null);
                }}
                submitLabel={editing ? "Update" : "Create"}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
