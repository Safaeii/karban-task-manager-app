import { useState, type FormEvent } from "react";
import { FiX } from "react-icons/fi";

import type { Reminder } from "../types/reminder";

type ReminderFormData = Omit<Reminder, "id" | "createdAt" | "isCompleted">;

type ReminderModalProps = {
  reminder: Reminder | null;
  onClose: () => void;
  onSubmit: (data: ReminderFormData) => void;
};

function ReminderModal({
  reminder,
  onClose,
  onSubmit,
}: ReminderModalProps) {
  const [title, setTitle] = useState(reminder?.title ?? "");
  const [description, setDescription] = useState(
    reminder?.description ?? "",
  );
  const [date, setDate] = useState(reminder?.date ?? "");
  const [time, setTime] = useState(reminder?.time ?? "");

  const fieldClass =
    "w-full rounded-xl border border-[var(--border-color)] bg-[var(--surface-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)] focus:border-[var(--color-accent)] transition";

  const labelClass =
    "mb-2 block text-sm font-medium text-[var(--text-primary)]";

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim() || !date || !time) return;

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      date,
      time,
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
        className="w-full max-w-md rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 text-[var(--text-primary)] shadow-2xl transition-colors duration-300"
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              {reminder ? "ویرایش یادآور" : "یادآور جدید"}
            </h2>

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              زمان انجام کار رو مشخص کن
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
              عنوان یادآور
            </label>

            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثلاً تمرین برنامه‌نویسی"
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
              placeholder="توضیحات اختیاری..."
              className={`${fieldClass} resize-none`}
            />
          </div>

          <div>
            <label className={labelClass}>
              تاریخ
            </label>

            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={fieldClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              ساعت
            </label>

            <input
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className={fieldClass}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 rounded-xl bg-[var(--color-accent)] px-4 py-3 text-sm font-semibold text-[#102D3B] transition hover:brightness-110"
            >
              {reminder ? "ذخیره تغییرات" : "ثبت یادآور"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[var(--border-color)] bg-[var(--surface-secondary)] px-4 py-3 text-sm text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
            >
              انصراف
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ReminderModal;