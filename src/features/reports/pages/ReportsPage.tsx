
import {
  FiCheckCircle,
  FiClock,
  FiList,
  FiTrendingUp,
  FiBarChart2,
} from "react-icons/fi";

import tasks from "../../tasks/data/tasks";

import type { Task } from "../../tasks/types/task";

import type { TaskPriority } from "../types/report";

import { getReportData } from "../services/reportService";

import ReportCard from "../components/ReportCard";
import ReportChart from "../components/ReportChart";

const priorityColors: Record<TaskPriority, string> = {
  high: "bg-red-400",
  medium: "bg-yellow-400",
  low: "bg-[#49D6C8]",
};

const ReportsPage = () => {
  const report = getReportData(tasks as Task[]);

  const {
    summary,
    statusReports,
    priorityReports,
    monthlyReports,
  } = report;

  return (
    <div className="space-y-7 pb-10" dir="rtl">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <FiBarChart2 className="text-xl text-[#49D6C8]" />

            <h1 className="text-2xl font-bold text-white">
              گزارش‌ها
            </h1>
          </div>

          <p className="text-sm text-[#A9C0CA]">
            عملکرد و میزان پیشرفت فعالیت‌های خود را بررسی کنید.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ReportCard
          title="کل وظایف"
          value={summary.totalTasks}
          description="تمام وظایف ثبت‌شده"
          icon={<FiList />}
        />

        <ReportCard
          title="وظایف انجام‌شده"
          value={summary.completedTasks}
          description="وظایفی که به پایان رسیده‌اند"
          icon={<FiCheckCircle />}
        />

        <ReportCard
          title="وظایف باقی‌مانده"
          value={summary.pendingTasks}
          description="وظایف در انتظار انجام"
          icon={<FiClock />}
        />

        <ReportCard
          title="نرخ تکمیل"
          value={`${summary.completionRate}%`}
          description="درصد وظایف انجام‌شده"
          icon={<FiTrendingUp />}
        />
      </div>

      {/* Overall Progress */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-[3px]">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-bold text-white">
            پیشرفت کلی
          </h3>

          <span className="text-lg font-bold text-[#49D6C8]">
            {summary.completionRate}%
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-[#49D6C8] transition-all duration-500"
            style={{
              width: `${summary.completionRate}%`,
            }}
          />
        </div>

        <p className="mt-3 text-xs text-[#829EAA]">
          {summary.completedTasks} وظیفه از مجموع{" "}
          {summary.totalTasks} وظیفه انجام شده است.
        </p>
      </div>

      {/* Charts */}
      <ReportChart
        statusReports={statusReports}
        monthlyReports={monthlyReports}
      />

      {/* Priority Reports */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-[3px]">
        <h3 className="mb-6 text-lg font-bold text-white">
          وظایف بر اساس اولویت
        </h3>

        <div className="space-y-6">
          {priorityReports.map((item) => {
            const percentage =
              summary.totalTasks > 0
                ? Math.round(
                    (item.count / summary.totalTasks) * 100
                  )
                : 0;

            return (
              <div key={item.priority}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm text-[#A9C0CA]">
                    اولویت {item.label}
                  </span>

                  <span className="text-sm font-bold text-white">
                    {item.count} وظیفه
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${priorityColors[item.priority]}`}
                    style={{
                      width: `${percentage}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Status Details */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-[3px]">
        <h3 className="mb-5 text-lg font-bold text-white">
          جزئیات وضعیت وظایف
        </h3>

        <div className="space-y-4">
          {statusReports.map((item) => (
            <div
              key={item.status}
              className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.025] p-4"
            >
              <div>
                <p className="text-sm font-medium text-white">
                  {item.label}
                </p>

                <p className="mt-1 text-xs text-[#829EAA]">
                  {item.percentage}% از کل وظایف
                </p>
              </div>

              <span className="text-lg font-bold text-[#49D6C8]">
                {item.count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
