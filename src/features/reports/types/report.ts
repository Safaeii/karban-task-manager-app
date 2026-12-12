
export type TaskStatus = "todo" | "in-progress" | "done";

export type TaskPriority = "low" | "medium" | "high";

export type StatusReport = {
  status: TaskStatus;
  label: string;
  count: number;
  percentage: number;
};

export type PriorityReport = {
  priority: TaskPriority;
  label: string;
  count: number;
};

export type MonthlyReport = {
  month: string;
  completed: number;
  created: number;
};

export type ReportSummary = {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  completionRate: number;
};

export type ReportData = {
  summary: ReportSummary;
  statusReports: StatusReport[];
  priorityReports: PriorityReport[];
  monthlyReports: MonthlyReport[];
};
