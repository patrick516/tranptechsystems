// src/pages/Dashboard/TrafficChart.tsx
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { TrafficPoint } from "@/services/analyticsService";

interface TrafficChartProps {
  data: TrafficPoint[];
  windowDays: number;
}

export default function TrafficChart({ data, windowDays }: TrafficChartProps) {
  const isEmpty = data.every((d) => d.pageviews === 0 && d.visitors === 0);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-gray-900">
            Website Traffic
          </h2>
          <p className="mt-0.5 text-xs text-gray-400">
            Last {windowDays} days · page views vs unique visitors
          </p>
        </div>
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700">
          Live
        </span>
      </div>

      {isEmpty ? (
        <p className="py-14 text-center text-sm text-gray-500">
          No traffic recorded yet. Once the site is live, views appear here in
          real time.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={data} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="pvGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#059669" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#059669" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="uvGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#eef2f6" />
            <XAxis
              dataKey="day"
              stroke="#9ca3af"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              minTickGap={28}
            />
            <YAxis
              allowDecimals={false}
              stroke="#9ca3af"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              width={44}
            />
            <Tooltip
              cursor={{ stroke: "#d1d5db", strokeDasharray: "3 3" }}
              contentStyle={{
                borderRadius: 8,
                border: "1px solid #e5e7eb",
                fontSize: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
              }}
            />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
            />
            <Area
              isAnimationActive={false}
              type="monotone"
              dataKey="pageviews"
              name="Page views"
              stroke="#059669"
              strokeWidth={2}
              fill="url(#pvGradient)"
            />
            <Area
              isAnimationActive={false}
              type="monotone"
              dataKey="visitors"
              name="Unique visitors"
              stroke="#0ea5e9"
              strokeWidth={2}
              fill="url(#uvGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
