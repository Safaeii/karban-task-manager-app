import { useEffect, useState } from "react";

import { useAuthContext } from "../../auth/hooks/useAuthContext";
import { getTasks } from "../../api/tasksApi";

import type { Task } from "../types/task";

import TasksStatusChart from "../components/TasksStatusChart";
import TasksTrendChart from "../components/TasksTrendChart";

import {
  FiCheckCircle,
  FiClock,
  FiList,
  FiTrendingUp,
} from "react-icons/fi";

function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loadingTasks, setLoadingTasks] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { user } = useAuthContext();

  useEffect(() => {
    if (!user) {
      return;
    }

    const userId = user.id;
    let isMounted = true;

    async function loadTasks() {
      try {
        setLoadingTasks(true);
        setError(null);

        const data = await getTasks(userId);

        if (isMounted) {
          setTasks(data);
        }
      } catch (err) {
        console.error("خطا در دریافت وظایف:", err);

        if (isMounted) {
          setError("دریافت وظایف با مشکل مواجه شد.");
        }
      } finally {
        if (isMounted) {
          setLoadingTasks(false);
        }
      }
    }

    loadTasks();

    return () => {
      isMounted = false;
    };
  }, [user]);

  const doneTasks = tasks.filter(
    (task) => task.status === "done"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "in-progress"
  ).length;

  const completionRate =
    tasks.length > 0
      ? Math.round((doneTasks / tasks.length) * 100)
      : 0;

  const statusStyles = {
    done: "border-[#49D6C8]/20 bg-[#49D6C8]/10 text-[#319D96] dark:text-[#70E8DC]",
    "in-progress":
      "border-amber-400/20 bg-amber-400/10 text-amber-700 dark:text-amber-300",
    todo: "border-[#8ABBD0]/20 bg-[#8ABBD0]/10 text-[#477D94] dark:text-[#A8D4E5]",
  };

  const priorityStyles = {
    high: "border-red-400/20 bg-red-400/10 text-red-700 dark:text-red-300",
    medium:
      "border-amber-400/20 bg-amber-400/10 text-amber-700 dark:text-amber-300",
    low: "border-[var(--border-color)] bg-[var(--surface-secondary)] text-[var(--text-secondary)]",
  };

  return (
    <main
      dir="rtl"
      className="space-y-6 p-4 text-[var(--text-primary)] transition-colors duration-300 sm:p-6"
    >
      {/* عنوان صفحه */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 backdrop-blur-[3px] sm:p-6">
        <div className="absolute right-0 top-0 h-full w-1 bg-[var(--color-accent)]" />

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
            <FiList size={22} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
              وظایف من
            </h1>

            <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
              مدیریت و بررسی وضعیت تمام وظایف شما
            </p>
          </div>
        </div>
      </div>

      {/* نمایش خطا */}
      {error && (
        <div className="rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {loadingTasks ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--border-color)] border-t-[var(--color-accent)]" />

          <p className="text-sm text-[var(--text-secondary)]">
            در حال دریافت وظایف...
          </p>
        </div>
      ) : (
        <>
          {/* آمار کلی */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 backdrop-blur-[3px] transition hover:border-[#49D6C8]/40">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[var(--text-secondary)]">
                  کل وظایف
                </p>
                <FiList className="text-xl text-[#8ABBD0]" />
              </div>

              <p className="mt-4 text-3xl font-black text-[var(--text-primary)]">
                {tasks.length.toLocaleString("fa-IR")}
              </p>

              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                تمام وظایف ثبت‌شده
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 backdrop-blur-[3px] transition hover:border-[#49D6C8]/40">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[var(--text-secondary)]">
                  انجام‌شده
                </p>
                <FiCheckCircle className="text-xl text-[#49D6C8]" />
              </div>

              <p className="mt-4 text-3xl font-black text-[#319D96] dark:text-[#49D6C8]">
                {doneTasks.toLocaleString("fa-IR")}
              </p>

              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                وظایف تکمیل‌شده
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 backdrop-blur-[3px] transition hover:border-amber-400/40">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[var(--text-secondary)]">
                  در حال انجام
                </p>
                <FiClock className="text-xl text-amber-500 dark:text-amber-300" />
              </div>

              <p className="mt-4 text-3xl font-black text-amber-600 dark:text-amber-300">
                {inProgressTasks.toLocaleString("fa-IR")}
              </p>

              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                وظایف در جریان
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 backdrop-blur-[3px] transition hover:border-[#8ABBD0]/40">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[var(--text-secondary)]">
                  درصد پیشرفت
                </p>
                <FiTrendingUp className="text-xl text-[#477D94] dark:text-[#8ABBD0]" />
              </div>

              <p className="mt-4 text-3xl font-black text-[#477D94] dark:text-[#8ABBD0]">
                {completionRate.toLocaleString("fa-IR")}٪
              </p>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--border-color)]">
                <div
                  className="h-full rounded-full bg-[var(--color-accent)] transition-all duration-500"
                  style={{ width: `${completionRate}%` }}
                />
              </div>
            </div>
          </section>

          {/* نمودارها */}
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <TasksStatusChart tasks={tasks} />
            <TasksTrendChart tasks={tasks} />
          </section>

          {/* لیست وظایف */}
          <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 backdrop-blur-[3px] sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-[var(--text-primary)]">
                  لیست وظایف
                </h2>

                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  جزئیات تمام وظایف ثبت‌شده
                </p>
              </div>

              <span className="rounded-lg border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/10 px-3 py-1.5 text-xs font-medium text-[#319D96] dark:text-[#70E8DC]">
                {tasks.length.toLocaleString("fa-IR")} وظیفه
              </span>
            </div>

            {tasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-color)] py-12">
                <FiList className="mb-3 text-3xl text-[var(--text-secondary)]" />

                <p className="text-sm text-[var(--text-secondary)]">
                  هنوز وظیفه‌ای ثبت نکرده‌اید.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="rounded-xl border border-[var(--border-color)] bg-[var(--surface-secondary)] p-4 transition-all duration-300 hover:border-[var(--color-accent)]/40"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0 flex-1">
                        <h3 className="break-words font-bold text-[var(--text-primary)]">
                          {task.title}
                        </h3>

                        <p className="mt-2 break-words text-sm leading-6 text-[var(--text-secondary)]">
                          {task.description || "بدون توضیحات"}
                        </p>

                        <p className="mt-2 text-xs text-[var(--text-secondary)]">
                          تاریخ ایجاد:{" "}
                          {new Date(task.createdAt).toLocaleDateString("fa-IR")}
                        </p>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        <span
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${statusStyles[task.status]}`}
                        >
                          {task.status === "done"
                            ? "انجام‌شده"
                            : task.status === "in-progress"
                              ? "در حال انجام"
                              : "شروع‌نشده"}
                        </span>

                        <span
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${priorityStyles[task.priority]}`}
                        >
                          {task.priority === "high"
                            ? "اولویت زیاد"
                            : task.priority === "medium"
                              ? "اولویت متوسط"
                              : "اولویت کم"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}

export default TasksPage;