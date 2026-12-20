// src/pages/Portfolio/PortfolioTable.tsx
import { ExternalLink, Pencil, Trash2 } from "lucide-react";
import type { Portfolio } from "@/services/portfolioService";
import Badge from "@/components/ui/Badge";

interface PortfolioTableProps {
  portfolios: Portfolio[];
  onEdit: (portfolio: Portfolio) => void;
  onDelete: (portfolio: Portfolio) => void;
}

export default function PortfolioTable({
  portfolios,
  onEdit,
  onDelete,
}: PortfolioTableProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {portfolios.map((item) => (
        <article
          key={item._id}
          className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5"
        >
          {/* Cover */}
          <div className="relative h-40 overflow-hidden bg-gradient-to-br from-brand-600 to-navy-900">
            {item.coverImage ? (
              <img
                src={item.coverImage}
                alt={item.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="text-3xl font-black uppercase tracking-tight text-white/25">
                  {(item.title || "?").slice(0, 2)}
                </span>
              </div>
            )}

            <div className="absolute left-3 top-3 flex gap-1.5">
              {item.featured && (
                <Badge tone="amber" dot className="bg-amber-50/95 backdrop-blur">
                  Featured
                </Badge>
              )}
              <Badge
                tone={item.published ? "success" : "slate"}
                dot
                className={item.published ? "bg-emerald-50/95 backdrop-blur" : "bg-white/95 backdrop-blur"}
              >
                {item.published ? "Live" : "Draft"}
              </Badge>
            </div>

            {item.liveUrl && (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noreferrer"
                title="Open live site"
                onClick={(e) => e.stopPropagation()}
                className="absolute right-3 top-3 rounded-lg bg-white/90 p-1.5 text-gray-700 opacity-0 backdrop-blur transition group-hover:opacity-100 hover:bg-white"
              >
                <ExternalLink size={15} />
              </a>
            )}
          </div>

          {/* Body */}
          <div className="flex flex-1 flex-col p-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className="line-clamp-1 text-sm font-semibold text-gray-900">
                {item.title}
              </h3>
              {item.category && (
                <span className="shrink-0 rounded-md bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-600">
                  {item.category}
                </span>
              )}
            </div>

            <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-gray-500">
              {item.description || "No description yet."}
            </p>

            {item.techStack?.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-brand-50 px-1.5 py-0.5 text-[11px] font-medium text-brand-700"
                  >
                    {tech}
                  </span>
                ))}
                {item.techStack.length > 4 && (
                  <span className="rounded-md bg-gray-50 px-1.5 py-0.5 text-[11px] font-medium text-gray-500">
                    +{item.techStack.length - 4}
                  </span>
                )}
              </div>
            )}

            <div className="mt-auto flex items-center justify-end gap-1 border-t border-gray-100 pt-3">
              <button
                onClick={() => onEdit(item)}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
              >
                <Pencil size={14} />
                Edit
              </button>
              <button
                onClick={() => onDelete(item)}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-rose-600 transition hover:bg-rose-50"
              >
                <Trash2 size={14} />
                Delete
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
