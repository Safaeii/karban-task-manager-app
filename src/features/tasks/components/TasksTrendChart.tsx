
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import type { Task } from "../types/task";

function TasksTrendChart({ tasks }: { tasks: Task[] }) {
  const chartData = [];

  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    const dayTasks = tasks.filter((task) => {
      const taskDate = new Date(task.createdAt);

      return (
        taskDate.getDate() === date.getDate() &&
        taskDate.getMonth() === date.getMonth() &&
        taskDate.getFullYear() === date.getFullYear()
      );
    });

    chartData.push({
      day: date.toLocaleDateString("fa-IR", {
        weekday: "short",
      }),
      tasks: dayTasks.length,
    });
  }

  return (
    <section className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-4 backdrop-blur-[3px] transition-colors duration-300 sm:p-5">
      {/* عنوان نمودار */}
      <div className="mb-5">
        <h3 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
          روند ثبت وظایف
        </h3>

        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          تعداد وظایف ثبت‌شده در هفت روز اخیر
        </p>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <LineChart
          data={chartData}
          margin={{ top: 15, right: 10, left: -15, bottom: 5 }}
        >
          <CartesianGrid
            strokeDasharray="3 5"
            stroke="var(--border-color)"
            vertical={false}
          />

          <XAxis
            dataKey="day"
            tick={{
              fill: "var(--text-secondary)",
              fontSize: 11,
            }}
            axisLine={false}
            tickLine={false}
            dy={10}
          />

          <YAxis
            allowDecimals={false}
            tick={{
              fill: "var(--text-secondary)",
              fontSize: 11,
            }}
            axisLine={false}
            tickLine={false}
            dx={-5}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "var(--surface)",
              border: "1px solid var(--border-color)",
              borderRadius: "12px",
              color: "var(--text-primary)",
              boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
              fontSize: "12px",
            }}
            labelStyle={{
              color: "var(--color-accent)",
              marginBottom: "5px",
            }}
            itemStyle={{
              color: "var(--text-primary)",
            }}
            cursor={{
              stroke: "var(--color-accent)",
              strokeDasharray: "4 4",
            }}
          />

          <Line
            type="monotone"
            dataKey="tasks"
            name="تعداد وظایف"
            stroke="#49D6C8"
            strokeWidth={3}
            dot={{
              r: 4,
              fill: "#49D6C8",
              stroke: "var(--app-bg)",
              strokeWidth: 2,
            }}
            activeDot={{
              r: 7,
              fill: "#70E8DC",
              stroke: "var(--surface)",
              strokeWidth: 2,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </section>
  );
}

export default TasksTrendChart;