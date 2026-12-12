
import type { Task } from "../../tasks/types/task";

import type {
  TaskStatus,
  TaskPriority,
  ReportData,
  StatusReport,
  PriorityReport,
  MonthlyReport,
} from "../types/report";

const statusLabels: Record<TaskStatus, string> = {
  todo: "انجام‌نشده",
  "in-progress": "در حال انجام",
  done: "انجام‌شده",
};

const priorityLabels: Record<TaskPriority, string> = {
  low: "کم",
  medium: "متوسط",
  high: "زیاد",
};

const statusList: TaskStatus[] = [
  "todo",
  "in-progress",
  "done",
];

const priorityList: TaskPriority[] = [
  "high",
  "medium",
  "low",
];

export const getReportData = (tasks: Task[]): ReportData => {
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "done"
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const completionRate =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

  const statuses: StatusReport[] = statusList.map((status) => {
    const count = tasks.filter(
      (task) => task.status === status
    ).length;

    return {
      status,
      label: statusLabels[status],
      count,
      percentage:
        totalTasks > 0
          ? Math.round((count / totalTasks) * 100)
          : 0,
    };
  });

  const priorities: PriorityReport[] = priorityList.map(
    (priority) => ({
      priority,
      label: priorityLabels[priority],
      count: tasks.filter(
        (task) => task.priority === priority
      ).length,
    })
  );

  const currentDate = new Date();
  const monthlyReports: MonthlyReport[] = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() - i,
      1
    );

    const year = date.getFullYear();
    const monthIndex = date.getMonth();

    const monthTasks = tasks.filter((task) => {
      const taskDate = new Date(task.createdAt);

      return (
        !Number.isNaN(taskDate.getTime()) &&
        taskDate.getFullYear() === year &&
        taskDate.getMonth() === monthIndex
      );
    });

    monthlyReports.push({
      month: date.toLocaleDateString("fa-IR", {
        month: "short",
      }),
      created: monthTasks.length,
      completed: monthTasks.filter(
        (task) => task.status === "done"
      ).length,
    });
  }

  return {
    summary: {
      totalTasks,
      completedTasks,
      pendingTasks,
      completionRate,
    },
    statusReports: statuses,
    priorityReports: priorities,
    monthlyReports,
  };
};
