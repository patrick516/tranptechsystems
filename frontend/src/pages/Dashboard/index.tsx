// src/pages/Dashboard/index.tsx
import { useCallback, useEffect, useState } from "react";
import {
  Users,
  UserPlus,
  Eye,
  MousePointerClick,
  RefreshCw,
  CalendarRange,
} from "lucide-react";
import { getDashboardStats } from "@/services/statsService";
import type { DashboardStats } from "@/services/statsService";
import { getAnalyticsSummary } from "@/services/analyticsService";
import type { AnalyticsSummary } from "@/services/analyticsService";
import KPICard from "./KPICard";
import TrafficChart from "./TrafficChart";
import LeadsDonutChart from "./LeadsDonutChart";
import LeadsTrendChart from "./LeadsTrendChart";
import LeadsByServiceChart from "./LeadsByServiceChart";
import PipelinePanel from "./PipelinePanel";
import TopPagesPanel from "./TopPagesPanel";
import QuotesPanel from "./QuotesPanel";
import RecentLeadsTable from "./RecentLeadsTable";

function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg border border-gray-100 bg-white p-5 shadow-sm ${className}`}
    >
      <div className="mb-4 h-3.5 w-32 rounded bg-gray-200" />
      <div className="h-8 w-24 rounded bg-gray-100" />
    </div>
  );
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    setRefreshing(true);
    try {
      const [nextStats, nextAnalytics] = await Promise.all([
        getDashboardStats(),
        getAnalyticsSummary(),
      ]);
      setStats(nextStats);
      setAnalytics(nextAnalytics);
      setError("");
    } catch {
      setError(
        "Failed to load dashboard data. Check your connection and try again.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading && !stats) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <Skeleton className="h-80 xl:col-span-2" />
          <Skeleton className="h-80" />
        </div>
      </div>
    );
  }

  if (error && !stats) {
    return (
      <div className="rounded-lg border border-rose-100 bg-rose-50 p-6 text-sm text-rose-700">
        {error}
        <button
          onClick={() => load()}
          className="ml-3 rounded-md bg-rose-600 px-3 py-1.5 font-semibold text-white transition hover:bg-rose-700"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!stats) return null;

  const traffic = analytics?.traffic;
  const leads = analytics?.leads;
  const quotes = analytics?.quotes;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Pipeline, quotations and website performance in one view.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-600">
            <CalendarRange size={14} className="text-gray-400" />
            Last {traffic?.windowDays ?? 30} days
          </span>
          <button
            onClick={() => load(true)}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 rounded-md bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
          >
            <RefreshCw
              size={14}
              className={refreshing ? "animate-spin" : undefined}
            />
            {refreshing ? "Refreshing" : "Refresh"}
          </button>
        </div>
      </div>

      {error && (
        <p className="rounded-md bg-amber-50 px-4 py-2.5 text-sm text-amber-700">
          {error}
        </p>
      )}

      {/* KPI row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          label="Total Leads"
          value={stats.totalLeads}
          delta={leads?.growth}
          deltaLabel={`${stats.leadsThisWeek} this week vs ${stats.leadsLastWeek} last week`}
          icon={<Users size={18} />}
          accent="brand"
        />
        <KPICard
          label="New Leads"
          value={stats.newLeads}
          sublabel="awaiting first response"
          icon={<UserPlus size={18} />}
          accent="sky"
        />
        <KPICard
          label="Page Views"
          value={traffic?.totalPageviews ?? 0}
          delta={traffic?.pageviewsGrowth}
          deltaLabel={`across ${traffic?.totalUniqueVisitors ?? 0} unique visitors`}
          icon={<Eye size={18} />}
          accent="violet"
        />
        <KPICard
          label="Visitor → Lead"
          value={`${leads?.conversionRate ?? 0}%`}
          sublabel={`${leads?.inWindow ?? 0} leads from ${
            traffic?.totalUniqueVisitors ?? 0
          } visitors · last ${traffic?.windowDays ?? 30} days`}
          icon={<MousePointerClick size={18} />}
          accent="amber"
        />
      </div>

      {/* Traffic + status breakdown */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <TrafficChart
            data={traffic?.series ?? []}
            windowDays={traffic?.windowDays ?? 30}
          />
        </div>
        <LeadsDonutChart data={stats.leadsByStatus} />
      </div>

      {/* Trend + service interest */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <LeadsTrendChart data={stats.leadsByMonth} />
        <LeadsByServiceChart data={stats.leadsByService ?? []} />
      </div>

      {/* Pipeline + quotations */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <PipelinePanel
          data={stats.leadsByStatus}
          engagementRate={stats.engagementRate ?? 0}
          conversionRate={leads?.conversionRate ?? 0}
        />
        <QuotesPanel
          data={stats.quotesByStatus ?? []}
          total={stats.totalQuotes ?? 0}
          winRate={quotes?.winRate ?? 0}
        />
      </div>

      {/* Traffic sources */}
      <TopPagesPanel
        pages={analytics?.topPages ?? []}
        referrers={analytics?.topReferrers ?? []}
      />

      <RecentLeadsTable leads={stats.recentLeads} />
    </div>
  );
}
