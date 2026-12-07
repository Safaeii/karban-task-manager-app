
import {
  FiBell,
  FiClock,
  FiCalendar,
  FiTrash2,
  FiEdit2,
  FiCheck,
} from "react-icons/fi";

import type { Reminder } from "../types/reminder";

type ReminderCardProps = {
  reminder: Reminder;
  onDelete: (id: number) => void;
  onEdit: (reminder: Reminder) => void;
  onToggle: (id: number) => void;
};

function ReminderCard({
  reminder,
  onDelete,
  onEdit,
  onToggle,
}: ReminderCardProps) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:bg-white/[0.06] ${
        reminder.isCompleted ? "opacity-60" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <div className="rounded-xl bg-[#49D6C8]/10 p-3 text-[#49D6C8]">
            <FiBell size={20} />
          </div>

          <div className="min-w-0">
            <h3
              className={`font-semibold ${
                reminder.isCompleted ? "line-through" : ""
              }`}
            >
              {reminder.title}
            </h3>

            {reminder.description && (
              <p className="mt-2 text-sm text-[#A9C0CA]">
                {reminder.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            onClick={() => onEdit(reminder)}
            title="ویرایش یادآور"
            className="rounded-lg p-2 text-[#A9C0CA] transition hover:bg-white/10 hover:text-[#49D6C8]"
          >
            <FiEdit2 size={16} />
          </button>

          <button
            onClick={() => onDelete(reminder.id)}
            title="حذف یادآور"
            className="rounded-lg p-2 text-[#A9C0CA] transition hover:bg-red-500/10 hover:text-red-400"
          >
            <FiTrash2 size={16} />
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-4 text-xs text-[#A9C0CA]">
          <span className="flex items-center gap-2">
            <FiCalendar size={14} />
            {reminder.date}
          </span>

          <span className="flex items-center gap-2">
            <FiClock size={14} />
            {reminder.time}
          </span>
        </div>

        <button
          onClick={() => onToggle(reminder.id)}
          className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition ${
            reminder.isCompleted
              ? "bg-[#49D6C8]/10 text-[#49D6C8]"
              : "bg-white/5 text-[#A9C0CA] hover:bg-[#49D6C8]/10 hover:text-[#49D6C8]"
          }`}
        >
          <FiCheck size={14} />
          {reminder.isCompleted ? "انجام شد" : "علامت‌گذاری"}
        </button>
      </div>
    </div>
  );
}

export default ReminderCard;
