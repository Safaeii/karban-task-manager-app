
import { useState } from "react";
import {
  FiX,
  FiCalendar,
  FiClock,
} from "react-icons/fi";

import type { CalendarEvent } from "../types/calendar";

type EventModalProps = {
  isOpen: boolean;
  selectedDate: string;
  event?: CalendarEvent | null;
  onClose: () => void;
  onSave: (event: Omit<CalendarEvent, "id">) => void;
};

const colors = [
  "#49D6C8",
  "#8ABBD0",
  "#F4B860",
  "#E98B9B",
  "#A78BFA",
];

type EventFormProps = {
  selectedDate: string;
  event?: CalendarEvent | null;
  onClose: () => void;
  onSave: (event: Omit<CalendarEvent, "id">) => void;
};

function EventForm({
  selectedDate,
  event,
  onClose,
  onSave,
}: EventFormProps) {
  const [title, setTitle] = useState(event?.title ?? "");
  const [description, setDescription] = useState(
    event?.description ?? ""
  );
  const [date, setDate] = useState(
    event?.date ?? selectedDate
  );
  const [time, setTime] = useState(event?.time ?? "");
  const [color, setColor] = useState(
    event?.color ?? colors[0]
  );

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!title.trim() || !date.trim()) return;

    onSave({
      title: title.trim(),
      description: description.trim(),
      date: date.trim(),
      time: time || null,
      color,
    });

    onClose();
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#102D3B]/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#829EAA] focus:border-[#49D6C8]/60";

  return (
    <div
      dir="rtl"
      onClick={onClose}
      className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#183B4B] p-5 text-white shadow-2xl sm:p-7"
    >
      <div
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">
              {event ? "ویرایش رویداد" : "رویداد جدید"}
            </h2>

            <p className="mt-1 text-xs text-[#A9C0CA]">
              جزئیات برنامه خودت رو وارد کن
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-white/[0.06] p-2 text-[#A9C0CA] transition hover:bg-white/10 hover:text-white"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-[#D5E7EC]">
              عنوان رویداد
            </label>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثلاً جلسه کاری"
              className={inputClass}
              required
              autoFocus
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#D5E7EC]">
              توضیحات
            </label>

            <textarea
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              placeholder="توضیحات رویداد..."
              rows={3}
              className={inputClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm text-[#D5E7EC]">
                <FiCalendar className="text-[#49D6C8]" />
                تاریخ
              </label>

              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="1405-01-01"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm text-[#D5E7EC]">
                <FiClock className="text-[#49D6C8]" />
                ساعت
              </label>

              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {/* Color */}
          <div>
            <label className="mb-3 block text-sm text-[#D5E7EC]">
              رنگ رویداد
            </label>

            <div className="flex items-center gap-3">
              {colors.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setColor(item)}
                  className={`h-8 w-8 rounded-full transition ${
                    color === item
                      ? "scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#183B4B]"
                      : "hover:scale-110"
                  }`}
                  style={{ backgroundColor: item }}
                  aria-label={`انتخاب رنگ ${item}`}
                />
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 rounded-xl bg-[#49D6C8] py-3 text-sm font-bold text-[#102D3B] transition hover:bg-[#70E8DC]"
            >
              {event ? "ذخیره تغییرات" : "ثبت رویداد"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/10 px-5 py-3 text-sm text-[#A9C0CA] transition hover:bg-white/5"
            >
              انصراف
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function EventModal({
  isOpen,
  selectedDate,
  event,
  onClose,
  onSave,
}: EventModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <EventForm
        key={`${selectedDate}-${event?.id ?? "new"}`}
        selectedDate={selectedDate}
        event={event}
        onClose={onClose}
        onSave={onSave}
      />
    </div>
  );
}

export default EventModal;
