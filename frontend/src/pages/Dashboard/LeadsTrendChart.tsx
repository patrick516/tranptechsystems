// src/pages/Dashboard/LeadsTrendChart.tsx
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { LeadsByMonth } from "@/services/statsService";

interface LeadsTrendChartProps {
  data: LeadsByMonth[];
}

export default function LeadsTrendChart({ data }: LeadsTrendChartProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-gray-900">
          Leads Trend
        </h2>
        <p className="mt-0.5 text-xs text-gray-400">
          New enquiries per month · last 6 months
        </p>
      </div>

      {data.length === 0 ? (
        <p className="py-10 text-center text-sm text-gray-500">
          Not enough data yet.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="leadsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#059669" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#059669" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
            <YAxis allowDecimals={false} stroke="#9ca3af" fontSize={12} />
            <Tooltip
              cursor={{ stroke: "#d1d5db", strokeDasharray: "3 3" }}
              contentStyle={{
                borderRadius: 8,
                border: "1px solid #e5e7eb",
                fontSize: 12,
              }}
            />
            <Area
              isAnimationActive={false}
              type="monotone"
              dataKey="count"
              stroke="#059669"
              strokeWidth={2}
              fill="url(#leadsGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
