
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
        className="w-full max-w-md rounded-2xl border border-white/10 bg-[#183B4B] p-6 shadow-2xl"
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">
              {reminder ? "ویرایش یادآور" : "یادآور جدید"}
            </h2>

            <p className="mt-1 text-sm text-[#A9C0CA]">
              زمان انجام کار رو مشخص کن
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[#A9C0CA] transition hover:bg-white/10 hover:text-white"
          >
            <FiX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm text-[#D5E2E8]">
              عنوان یادآور
            </label>

            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثلاً تمرین برنامه‌نویسی"
              className="w-full rounded-xl border border-white/10 bg-[#102D3B] px-4 py-3 text-sm text-white outline-none placeholder:text-[#829EAA] focus:border-[#49D6C8]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#D5E2E8]">
              توضیحات
            </label>

            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="توضیحات اختیاری..."
              className="w-full resize-none rounded-xl border border-white/10 bg-[#102D3B] px-4 py-3 text-sm text-white outline-none placeholder:text-[#829EAA] focus:border-[#49D6C8]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#D5E2E8]">
              تاریخ
            </label>

            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#102D3B] px-4 py-3 text-sm text-white outline-none focus:border-[#49D6C8]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#D5E2E8]">
              ساعت
            </label>

            <input
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#102D3B] px-4 py-3 text-sm text-white outline-none focus:border-[#49D6C8]"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 rounded-xl bg-[#49D6C8] px-4 py-3 text-sm font-semibold text-[#102D3B] transition hover:bg-[#70E8DC]"
            >
              {reminder ? "ذخیره تغییرات" : "ثبت یادآور"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/10 px-4 py-3 text-sm text-[#A9C0CA] transition hover:bg-white/5"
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
