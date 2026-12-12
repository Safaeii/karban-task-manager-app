import {
  FiCalendar,
  FiClock,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

import type { CalendarEvent } from "../types/calendar";

type EventListProps = {
  events: CalendarEvent[];
  onEdit: (event: CalendarEvent) => void;
  onDelete: (id: string) => void;
};

function EventList({
  events,
  onEdit,
  onDelete,
}: EventListProps) {
  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center py-8 text-center">
        <div className="mb-4 rounded-2xl bg-[var(--surface-secondary)] p-4 text-[var(--text-secondary)]">
          <FiCalendar size={30} />
        </div>

        <p className="text-sm font-medium text-[var(--text-primary)]">
          رویدادی برای این روز ثبت نشده
        </p>

        <p className="mt-2 text-xs text-[var(--text-secondary)]">
          می‌تونی اولین برنامه خودت رو اضافه کنی.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {events
        .slice()
        .sort((a, b) => (a.time ?? "").localeCompare(b.time ?? ""))
        .map((event) => (
          <div
            key={event.id}
            className="group rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-4 transition hover:bg-[var(--surface-secondary)]"
          >
            <div className="flex items-start gap-3">
              <div
                className="mt-1 h-10 w-1 shrink-0 rounded-full"
                style={{ backgroundColor: event.color }}
              />

              <div className="min-w-0 flex-1">
                <h4 className="font-semibold text-[var(--text-primary)]">
                  {event.title}
                </h4>

                {event.description && (
                  <p className="mt-2 text-xs leading-6 text-[var(--text-secondary)]">
                    {event.description}
                  </p>
                )}

                {event.time && (
                  <div className="mt-3 flex items-center gap-2 text-xs text-[var(--color-accent)]">
                    <FiClock size={14} />
                    <span>{event.time}</span>
                  </div>
                )}
              </div>

              <div className="flex gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                <button
                  type="button"
                  onClick={() => onEdit(event)}
                  className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--color-accent)]/10 hover:text-[var(--color-accent)]"
                  aria-label="ویرایش رویداد"
                >
                  <FiEdit2 size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (
                      window.confirm("از حذف این رویداد مطمئنی؟")
                    ) {
                      onDelete(event.id);
                    }
                  }}
                  className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-red-500/10 hover:text-red-500"
                  aria-label="حذف رویداد"
                >
                  <FiTrash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
    </div>
  );
}

export default EventList;