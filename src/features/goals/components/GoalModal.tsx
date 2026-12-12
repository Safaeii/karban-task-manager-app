import { useState, type FormEvent } from "react";
import { FiX } from "react-icons/fi";

import type { Goal } from "../types/goal";

type GoalFormData = Omit<Goal, "id" | "createdAt">;

type GoalModalProps = {
  goal: Goal | null;
  onClose: () => void;
  onSubmit: (data: GoalFormData) => void;
};

const fieldClass =
  "w-full rounded-xl border border-[var(--border-color)] bg-[var(--surface-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)] focus:border-[var(--color-accent)] transition";

const labelClass =
  "mb-2 block text-sm font-medium text-[var(--text-primary)]";

function GoalModal({ goal, onClose, onSubmit }: GoalModalProps) {
  const [title, setTitle] = useState(goal?.title ?? "");
  const [description, setDescription] = useState(
    goal?.description ?? "",
  );
  const [deadline, setDeadline] = useState(goal?.deadline ?? "");
  const [progress, setProgress] = useState(goal?.progress ?? 0);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      deadline,
      progress,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 text-[var(--text-primary)] shadow-2xl"
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">
              {goal ? "ویرایش هدف" : "ایجاد هدف جدید"}
            </h2>

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              اطلاعات هدف خودت رو وارد کن
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--surface-secondary)] hover:text-[var(--text-primary)]"
          >
            <FiX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={labelClass}>
              عنوان هدف
            </label>

            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثلاً یادگیری React"
              className={fieldClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              توضیحات
            </label>

            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="توضیح کوتاهی درباره هدفت..."
              className={`${fieldClass} resize-none`}
            />
          </div>

          <div>
            <label className={labelClass}>
              تاریخ پایان
            </label>

            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className={fieldClass}
            />
          </div>

          {goal && (
            <div>
              <label className="mb-2 flex justify-between text-sm font-medium text-[var(--text-primary)]">
                <span>درصد پیشرفت</span>
                <span className="text-[var(--color-accent)]">
                  {progress}٪
                </span>
              </label>

              <input
                type="range"
                min={0}
                max={100}
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                className="w-full accent-[var(--color-accent)]"
              />
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 rounded-xl bg-[var(--color-accent)] px-4 py-3 text-sm font-semibold text-[#102D3B] transition hover:brightness-110"
            >
              {goal ? "ذخیره تغییرات" : "ثبت هدف"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[var(--border-color)] px-4 py-3 text-sm text-[var(--text-secondary)] transition hover:bg-[var(--surface-secondary)]"
            >
              انصراف
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default GoalModal;