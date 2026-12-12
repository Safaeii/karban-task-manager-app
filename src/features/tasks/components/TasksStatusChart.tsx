
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import type { Task } from "../types/task";

function TasksStatusChart({ tasks }: { tasks: Task[] }) {
  const doneTasks = tasks.filter(
    (task) => task.status === "done"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "in-progress"
  ).length;

  const todoTasks = tasks.filter(
    (task) => task.status === "todo"
  ).length;

  const chartData = [
    { name: "انجام‌شده", value: doneTasks },
    { name: "در حال انجام", value: inProgressTasks },
    { name: "شروع‌نشده", value: todoTasks },
  ];

  const COLORS = ["#49D6C8", "#E5B765", "#8ABBD0"];

  return (
    <section className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-4 backdrop-blur-[3px] transition-colors duration-300 sm:p-5">
      {/* عنوان */}
      <div className="mb-2">
        <h3 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
          وضعیت وظایف
        </h3>

        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          نمای کلی از پیشرفت کارها
        </p>
      </div>

      {/* نمودار */}
      <div className="relative">
        <ResponsiveContainer width="100%" height={230}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={88}
              paddingAngle={4}
              stroke="none"
              cornerRadius={5}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border-color)",
                borderRadius: "12px",
                color: "var(--text-primary)",
                boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
                fontSize: "12px",
              }}
              itemStyle={{
                color: "var(--text-primary)",
              }}
              labelStyle={{
                color: "var(--color-accent)",
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* عدد کل وظایف */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-black text-[var(--text-primary)]">
            {tasks.length.toLocaleString("fa-IR")}
          </span>

          <span className="mt-1 text-[11px] text-[var(--text-secondary)]">
            کل وظایف
          </span>
        </div>
      </div>

      {/* راهنمای رنگ‌ها */}
      <div className="mt-2 grid grid-cols-3 gap-2 border-t border-[var(--border-color)] pt-4">
        {chartData.map((item, index) => (
          <div
            key={item.name}
            className="flex flex-col items-center gap-2"
          >
            <span className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: COLORS[index] }}
              />

              <span className="text-[10px] text-[var(--text-secondary)] sm:text-xs">
                {item.name}
              </span>
            </span>

            <span className="text-sm font-bold text-[var(--text-primary)]">
              {item.value.toLocaleString("fa-IR")}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TasksStatusChart;
