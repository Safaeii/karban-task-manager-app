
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

    if (!title.trim()) {
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      categoryId: categoryId || null,
    });
  }

  const fieldClass =
    "w-full rounded-xl border border-white/10 bg-[#102D3B]/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#6F8C99] focus:border-[#49D6C8]/50 focus:ring-2 focus:ring-[#49D6C8]/10";

  const labelClass =
    "mb-2 block text-sm font-medium text-[#B8CCD5]";

  return (
    <form
      onSubmit={handleSubmit}
      dir="rtl"
      className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5 shadow-sm backdrop-blur-[3px] sm:p-6"
    >
      {/* نوار تزئینی */}
      <div className="absolute right-0 top-0 h-full w-1 bg-[#49D6C8]/70" />

      {/* عنوان فرم */}
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#49D6C8]/20 bg-[#49D6C8]/10 text-[#70E8DC]">
          {initialTask ? <FiSave size={19} /> : <FiPlus size={20} />}
        </div>

        <div>
          <h2 className="text-lg font-bold text-white">
            {initialTask ? "ویرایش وظیفه" : "افزودن وظیفه جدید"}
          </h2>

          <p className="mt-1 text-xs text-[#829EAA]">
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
              <option className="bg-[#183B4B]" value="low">کم</option>
              <option className="bg-[#183B4B]" value="medium">متوسط</option>
              <option className="bg-[#183B4B]" value="high">زیاد</option>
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
              <option className="bg-[#183B4B]" value="">
                بدون دسته‌بندی
              </option>

              {categories.map((category) => (
                <option
                  className="bg-[#183B4B]"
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
        <div className="flex flex-wrap gap-3 border-t border-white/[0.08] pt-5">
          <button
            type="submit"
            disabled={!title.trim()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#49AFA8] px-5 py-3 text-sm font-bold text-[#102D3B] transition hover:bg-[#70D5CB] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
          >
            {initialTask ? <FiSave size={17} /> : <FiPlus size={18} />}
            {initialTask ? "ذخیره تغییرات" : "افزودن وظیفه"}
          </button>

          {initialTask && (
            <button
              type="button"
              onClick={onCancel}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-[#B8CCD5] transition hover:border-white/20 hover:bg-white/[0.07] sm:w-auto"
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
