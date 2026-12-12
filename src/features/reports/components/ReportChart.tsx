
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import type {
  StatusReport,
  MonthlyReport,
} from "../types/report";

type ReportChartProps = {
  statusReports: StatusReport[];
  monthlyReports: MonthlyReport[];
};

const STATUS_COLORS = [
  "#F59E0B",
  "#3B82F6",
  "#49D6C8",
];

const ReportChart = ({
  statusReports,
  monthlyReports,
}: ReportChartProps) => {
  const hasStatusData = statusReports.some(
    (item) => item.count > 0
  );

  const hasMonthlyData = monthlyReports.some(
    (item) => item.created > 0
  );

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      {/* Status Chart */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-[3px]">
        <h3 className="mb-6 text-lg font-bold text-white">
          وضعیت وظایف
        </h3>

        {hasStatusData ? (
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusReports}
                  dataKey="count"
                  nameKey="label"
                  cx="50%"
                  cy="45%"
                  outerRadius={90}
                  innerRadius={55}
                  paddingAngle={4}
                >
                  {statusReports.map((item, index) => (
                    <Cell
                      key={item.status}
                      fill={STATUS_COLORS[index]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) => [
                    `${value ?? 0} وظیفه`,
                    "تعداد",
                  ]}
                  contentStyle={{
                    backgroundColor: "#183B4B",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                    color: "#fff",
                  }}
                />

                <Legend
                  verticalAlign="bottom"
                  formatter={(value) => (
                    <span className="text-xs text-[#A9C0CA]">
                      {value}
                    </span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="flex h-[280px] items-center justify-center text-sm text-[#829EAA]">
            هنوز وظیفه‌ای ثبت نشده است.
          </div>
        )}
      </div>

      {/* Monthly Chart */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-[3px]">
        <h3 className="mb-6 text-lg font-bold text-white">
          عملکرد شش ماه اخیر
        </h3>

        {hasMonthlyData ? (
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyReports}
                margin={{
                  top: 10,
                  right: 0,
                  left: -20,
                  bottom: 5,
                }}
              >
                <CartesianGrid
                  stroke="rgba(255,255,255,0.08)"
                  vertical={false}
                />

                <XAxis
                  dataKey="month"
                  tick={{
                    fill: "#A9C0CA",
                    fontSize: 11,
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  allowDecimals={false}
                  tick={{
                    fill: "#A9C0CA",
                    fontSize: 11,
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#183B4B",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                    color: "#fff",
                  }}
                />

                <Legend
                  formatter={(value) => (
                    <span className="text-xs text-[#A9C0CA]">
                      {value === "created"
                        ? "وظایف ثبت‌شده"
                        : "وظایف انجام‌شده"}
                    </span>
                  )}
                />

                <Bar
                  dataKey="created"
                  name="created"
                  fill="#3B82F6"
                  radius={[5, 5, 0, 0]}
                />

                <Bar
                  dataKey="completed"
                  name="completed"
                  fill="#49D6C8"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="flex h-[280px] items-center justify-center text-sm text-[#829EAA]">
            اطلاعاتی برای نمایش وجود ندارد.
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportChart;
