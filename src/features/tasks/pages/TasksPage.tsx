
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
      setLoadingTasks(false);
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
    done: "border-[#49D6C8]/20 bg-[#49D6C8]/10 text-[#70E8DC]",
    "in-progress":
      "border-amber-400/20 bg-amber-400/10 text-amber-300",
    todo: "border-[#8ABBD0]/20 bg-[#8ABBD0]/10 text-[#A8D4E5]",
  };

  const priorityStyles = {
    high: "border-red-400/20 bg-red-400/10 text-red-300",
    medium:
      "border-amber-400/20 bg-amber-400/10 text-amber-300",
    low: "border-white/10 bg-white/[0.05] text-[#A9C0CA]",
  };

  return (
    <main dir="rtl" className="space-y-6 p-4 text-white sm:p-6">

      {/* عنوان صفحه */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-[3px] sm:p-6">
        <div className="absolute right-0 top-0 h-full w-1 bg-[#49D6C8]" />

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#49D6C8]/10 text-[#70E8DC]">
            <FiList size={22} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-white sm:text-2xl">
              وظایف من
            </h1>

            <p className="mt-1 text-xs text-[#91AEBB] sm:text-sm">
              مدیریت و بررسی وضعیت تمام وظایف شما
            </p>
          </div>
        </div>
      </div>

      {/* نمایش خطا */}
      {error && (
        <div className="rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      {loadingTasks ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.025] py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-[#49D6C8]" />
          <p className="text-sm text-[#91AEBB]">
            در حال دریافت وظایف...
          </p>
        </div>
      ) : (
        <>
          {/* آمار کلی */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-[3px] transition hover:border-[#49D6C8]/25">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#A9C0CA]">
                  کل وظایف
                </p>
                <FiList className="text-xl text-[#8ABBD0]" />
              </div>

              <p className="mt-4 text-3xl font-black text-white">
                {tasks.length.toLocaleString("fa-IR")}
              </p>

              <p className="mt-2 text-xs text-[#829EAA]">
                تمام وظایف ثبت‌شده
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-[3px] transition hover:border-[#49D6C8]/25">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#A9C0CA]">
                  انجام‌شده
                </p>
                <FiCheckCircle className="text-xl text-[#49D6C8]" />
              </div>

              <p className="mt-4 text-3xl font-black text-[#49D6C8]">
                {doneTasks.toLocaleString("fa-IR")}
              </p>

              <p className="mt-2 text-xs text-[#829EAA]">
                وظایف تکمیل‌شده
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-[3px] transition hover:border-amber-300/25">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#A9C0CA]">
                  در حال انجام
                </p>
                <FiClock className="text-xl text-amber-300" />
              </div>

              <p className="mt-4 text-3xl font-black text-amber-300">
                {inProgressTasks.toLocaleString("fa-IR")}
              </p>

              <p className="mt-2 text-xs text-[#829EAA]">
                وظایف در جریان
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-[3px] transition hover:border-[#8ABBD0]/25">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#A9C0CA]">
                  درصد پیشرفت
                </p>
                <FiTrendingUp className="text-xl text-[#8ABBD0]" />
              </div>

              <p className="mt-4 text-3xl font-black text-[#8ABBD0]">
                {completionRate.toLocaleString("fa-IR")}٪
              </p>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#49D6C8] transition-all duration-500"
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
          <section className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-[3px] sm:p-6">

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-white">
                  لیست وظایف
                </h2>

                <p className="mt-1 text-xs text-[#829EAA]">
                  جزئیات تمام وظایف ثبت‌شده
                </p>
              </div>

              <span className="rounded-lg border border-[#49D6C8]/20 bg-[#49D6C8]/10 px-3 py-1.5 text-xs font-medium text-[#70E8DC]">
                {tasks.length.toLocaleString("fa-IR")} وظیفه
              </span>
            </div>

            {tasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 py-12">
                <FiList className="mb-3 text-3xl text-[#638391]" />

                <p className="text-sm text-[#91AEBB]">
                  هنوز وظیفه‌ای ثبت نکرده‌اید.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="rounded-xl border border-white/[0.08] bg-[#183B4B]/40 p-4 transition-all duration-300 hover:border-[#49D6C8]/25 hover:bg-[#183B4B]/65"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                      {/* اطلاعات وظیفه */}
                      <div className="min-w-0 flex-1">
                        <h3 className="break-words font-bold text-white">
                          {task.title}
                        </h3>

                        <p className="mt-2 break-words text-sm leading-6 text-[#A9C0CA]">
                          {task.description || "بدون توضیحات"}
                        </p>

                        <p className="mt-2 text-xs text-[#829EAA]">
                          تاریخ ایجاد:{" "}
                          {new Date(task.createdAt).toLocaleDateString("fa-IR")}
                        </p>
                      </div>

                      {/* وضعیت و اولویت */}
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
