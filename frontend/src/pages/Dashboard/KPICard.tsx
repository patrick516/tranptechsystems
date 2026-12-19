// src/pages/Dashboard/KPICard.tsx
import type { ReactNode } from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface KPICardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  delta?: number;
  deltaLabel?: string;
  icon: ReactNode;
  accent?: "brand" | "sky" | "amber" | "violet";
}

const accents = {
  brand: "bg-brand-50 text-brand-700",
  sky: "bg-sky-50 text-sky-700",
  amber: "bg-amber-50 text-amber-700",
  violet: "bg-violet-50 text-violet-700",
};

export default function KPICard({
  label,
  value,
  sublabel,
  delta,
  deltaLabel,
  icon,
  accent = "brand",
}: KPICardProps) {
  const deltaTone =
    delta === undefined || delta === 0
      ? "text-gray-500 bg-gray-100"
      : delta > 0
        ? "text-emerald-700 bg-emerald-50"
        : "text-rose-700 bg-rose-50";

  const DeltaIcon =
    delta === undefined || delta === 0
      ? Minus
      : delta > 0
        ? TrendingUp
        : TrendingDown;

  return (
    <div className="group rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-gray-500">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
            {value}
          </p>
        </div>
        <span
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110",
            accents[accent],
          )}
        >
          {icon}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-2">
        {delta !== undefined && (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold",
              deltaTone,
            )}
          >
            <DeltaIcon size={12} strokeWidth={2.5} />
            {Math.abs(delta)}%
          </span>
        )}
        <p className="text-xs text-gray-400">
          {deltaLabel ?? sublabel ?? "\u00A0"}
        </p>
      </div>
    </div>
  );
}
