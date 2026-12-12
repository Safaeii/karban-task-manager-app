
import { useState, type FormEvent } from "react";

import type { Task, TaskPriority } from "../types/task";
import type { Category } from "../../categories/types/category";

import { FiPlus, FiSave, FiX } from "react-icons/fi";

interface CreateTaskFormProps {
  onSubmit: (task: {
    title: string;
    description: string;
    priority: TaskPriority;
    categoryId: string | null;
  }) => void;

  categories: Category[];
  initialTask?: Task | null;
  onCancel?: () => void;
}

function CreateTaskForm({
  onSubmit,
  categories,
  initialTask,
  onCancel,
}: CreateTaskFormProps) {
  const [title, setTitle] = useState(initialTask?.title ?? "");

  const [description, setDescription] = useState(
    initialTask?.description ?? ""
  );

  const [priority, setPriority] = useState<TaskPriority>(
    initialTask?.priority ?? "medium"
  );

  const [categoryId, setCategoryId] = useState(
    initialTask?.categoryId ?? ""
  );

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      categoryId: categoryId || null,
    });
  }

  const fieldClass =
    "w-full rounded-xl border border-[var(--border-color)] bg-[var(--surface-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[var(--text-primary)]";

  return (
    <form
      onSubmit={handleSubmit}
      dir="rtl"
      className="relative w-full overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 shadow-sm backdrop-blur-[3px] transition-colors duration-300 sm:p-6"
    >
      {/* نوار تزئینی */}
      <div className="absolute right-0 top-0 h-full w-1 bg-[var(--color-accent)]" />

      {/* عنوان فرم */}
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
          {initialTask ? <FiSave size={19} /> : <FiPlus size={20} />}
        </div>

        <div>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            {initialTask ? "ویرایش وظیفه" : "افزودن وظیفه جدید"}
          </h2>

          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            {initialTask
              ? "اطلاعات وظیفه را ویرایش کنید"
              : "وظیفه جدیدت را به برنامه اضافه کن"}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {/* عنوان وظیفه */}
        <div>
          <label className={labelClass}>
            عنوان وظیفه
          </label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="مثلاً طراحی صفحه ورود"
            required
            className={fieldClass}
          />
        </div>

        {/* توضیحات */}
        <div>
          <label className={labelClass}>
            توضیحات
          </label>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="توضیحات وظیفه را وارد کنید..."
            rows={3}
            className={`${fieldClass} resize-none leading-6`}
          />
        </div>

        {/* اولویت و دسته‌بندی */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>
              اولویت وظیفه
            </label>

            <select
              value={priority}
              onChange={(e) =>
                setPriority(e.target.value as TaskPriority)
              }
              className={fieldClass}
            >
              <option value="low">کم</option>
              <option value="medium">متوسط</option>
              <option value="high">زیاد</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>
              دسته‌بندی وظیفه
            </label>

            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className={fieldClass}
            >
              <option value="">
                بدون دسته‌بندی
              </option>

              {categories.map((category) => (
                <option
                  key={category.id}
                  value={category.id}
                >
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* دکمه‌ها */}
        <div className="flex flex-wrap gap-3 border-t border-[var(--border-color)] pt-5">
          <button
            type="submit"
            disabled={!title.trim()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-3 text-sm font-bold text-[#102D3B] transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
          >
            {initialTask ? <FiSave size={17} /> : <FiPlus size={18} />}
            {initialTask ? "ذخیره تغییرات" : "افزودن وظیفه"}
          </button>

          {initialTask && (
            <button
              type="button"
              onClick={onCancel}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--surface-secondary)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:opacity-80 sm:w-auto"
            >
              <FiX size={17} />
              انصراف
            </button>
          )}
        </div>
      </div>
    </form>
  );
}

export default CreateTaskForm;
