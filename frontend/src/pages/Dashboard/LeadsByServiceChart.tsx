// src/pages/Dashboard/LeadsByServiceChart.tsx
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import type { CountByLabel } from "@/services/statsService";

interface LeadsByServiceChartProps {
  data: CountByLabel[];
}

const BAR_COLORS = [
  "#059669",
  "#10b981",
  "#34d399",
  "#6ee7b7",
  "#0ea5e9",
  "#38bdf8",
  "#f59e0b",
  "#94a3b8",
];

const truncate = (value: string, max = 26) =>
  value.length > max ? `${value.slice(0, max - 1)}…` : value;

export default function LeadsByServiceChart({ data }: LeadsByServiceChartProps) {
  const chartData = data.map((d) => ({
    ...d,
    short: truncate(d.service),
  }));

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-gray-900">
          Interest by Service
        </h2>
        <p className="mt-0.5 text-xs text-gray-400">
          Which offerings clients ask about most
        </p>
      </div>

      {chartData.length === 0 ? (
        <p className="py-14 text-center text-sm text-gray-500">
          No service interest recorded yet.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 0, right: 12, left: 4, bottom: 0 }}
            barCategoryGap={8}
          >
            <XAxis
              type="number"
              allowDecimals={false}
              stroke="#9ca3af"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              type="category"
              dataKey="short"
              width={150}
              stroke="#6b7280"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              cursor={{ fill: "#f9fafb" }}
              contentStyle={{
                borderRadius: 8,
                border: "1px solid #e5e7eb",
                fontSize: 12,
              }}
              formatter={(value, _name, item) => [
                value,
                (item?.payload as { service?: string })?.service ?? "Leads",
              ]}
            />
            <Bar
              dataKey="count"
              radius={[0, 6, 6, 0]}
              maxBarSize={22}
              isAnimationActive={false}
            >
              {chartData.map((entry, i) => (
                <Cell
                  key={entry.service}
                  fill={BAR_COLORS[i % BAR_COLORS.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
