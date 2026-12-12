
import { useEffect, useRef, useState } from "react";

import StatsCard from "../components/StatsCard";
import KanbanBoard from "../components/KanbanBoard";

import { useAuthContext } from "../../auth/hooks/useAuthContext";

import {
  getTasks,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
} from "../../api/tasksApi";

import { getCategories } from "../../categories/api/categoriesApi";

import type { Category } from "../../categories/types/category";

import type {
  Task,
  TaskPriority,
  TaskStatus,
} from "../../tasks/types/task";

import CreateTaskForm from "../../tasks/components/CreateTaskForm";

interface TaskFormData {
  title: string;
  description: string;
  priority: TaskPriority;
  categoryId: string | null;
}

function DashboardPage() {
  const { user } = useAuthContext();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [loadingTasks, setLoadingTasks] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) return;

    const userId = user.id;
    let isMounted = true;

    async function loadData() {
      setLoadingTasks(true);
      setError(null);

      try {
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

      try {
        const data = await getCategories(userId);

        if (isMounted) {
          setCategories(data);
        }
      } catch (err) {
        console.error("خطا در دریافت دسته‌بندی‌ها:", err);

        if (isMounted) {
          setError("دریافت دسته‌بندی‌ها با مشکل مواجه شد.");
        }
      }
    }

    loadData();

    return () => {
      isMounted = false;
    };
  }, [user]);

  async function handleCreateTask(task: TaskFormData) {
    if (!user) return;

    try {
      setError(null);

      const newTask = await createTask(user.id, task);

      setTasks((prevTasks) => [newTask, ...prevTasks]);
    } catch (err) {
      console.error("خطا در ایجاد وظیفه:", err);
      setError("ایجاد وظیفه با مشکل مواجه شد.");
    }
  }

  async function handleSaveTask(task: TaskFormData) {
    if (!user || !editingTask) return;

    try {
      setError(null);

      const updatedTask = await updateTask(
        editingTask.id,
        user.id,
        task
      );

      setTasks((prevTasks) =>
        prevTasks.map((item) =>
          item.id === updatedTask.id ? updatedTask : item
        )
      );

      setEditingTask(null);
    } catch (err) {
      console.error("خطا در ویرایش وظیفه:", err);
      setError("ویرایش وظیفه با مشکل مواجه شد.");
    }
  }

  async function handleTaskStatusChange(
    taskId: string,
    status: TaskStatus
  ) {
    if (!user) return;

    try {
      setError(null);

      await updateTaskStatus(taskId, user.id, status);

      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === taskId ? { ...task, status } : task
        )
      );
    } catch (err) {
      console.error("خطا در تغییر وضعیت وظیفه:", err);
      setError("تغییر وضعیت وظیفه با مشکل مواجه شد.");
    }
  }

  async function handleDeleteTask(taskId: string) {
    if (!user) return;

    const confirmed = window.confirm(
      "آیا از حذف این وظیفه مطمئن هستید؟"
    );

    if (!confirmed) return;

    try {
      setError(null);

      await deleteTask(taskId, user.id);

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task.id !== taskId)
      );

      if (editingTask?.id === taskId) {
        setEditingTask(null);
      }
    } catch (err) {
      console.error("خطا در حذف وظیفه:", err);
      setError("حذف وظیفه با مشکل مواجه شد.");
    }
  }

  function handleEditTask(task: Task) {
    setEditingTask(task);

    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });
  }

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "done"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "in-progress"
  ).length;

  return (
    <main
      dir="rtl"
      className="relative min-h-full space-y-6 text-[var(--text-primary)] transition-colors duration-300"
    >
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] px-5 py-5 backdrop-blur-[3px] transition-colors duration-300 sm:px-7 sm:py-6">
        <div className="absolute right-0 top-0 h-full w-1 bg-[var(--color-accent)]" />

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />

              <span className="text-xs font-semibold text-[var(--color-accent)]">
                فضای مدیریت کارها
              </span>
            </div>

            <h1 className="text-xl font-black text-[var(--text-primary)] sm:text-2xl">
              داشبورد مدیریت وظایف
            </h1>

            <p className="mt-2 text-xs leading-6 text-[var(--text-secondary)] sm:text-sm">
              وظایف خودت رو مدیریت کن و قدم‌به‌قدم پیشرفتت رو ببین.
            </p>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard
          title="کل وظایف"
          value={totalTasks}
          color="#49D6C8"
        />

        <StatsCard
          title="وظایف انجام‌شده"
          value={completedTasks}
          color="#70E8DC"
        />

        <StatsCard
          title="وظایف در حال انجام"
          value={inProgressTasks}
          color="#8ABBD0"
        />
      </div>

      {/* Create / Edit Task */}
      {!loadingTasks && user && (
        <div
          ref={formRef}
          className="scroll-mt-8 rounded-2xl"
        >
          <CreateTaskForm
            key={editingTask?.id ?? "new-task"}
            categories={categories}
            initialTask={editingTask}
            onSubmit={editingTask ? handleSaveTask : handleCreateTask}
            onCancel={() => setEditingTask(null)}
          />
        </div>
      )}

      {/* Kanban Board */}
      <div className="relative">
        {loadingTasks ? (
          <div className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)]">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--border-color)] border-t-[var(--color-accent)]" />

            <p className="text-sm text-[var(--text-secondary)]">
              در حال دریافت وظایف...
            </p>
          </div>
        ) : (
          <KanbanBoard
            tasks={tasks}
            onStatusChange={handleTaskStatusChange}
            onDelete={handleDeleteTask}
            onEdit={handleEditTask}
          />
        )}
      </div>
    </main>
  );
}

export default DashboardPage;
