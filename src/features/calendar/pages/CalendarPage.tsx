import { useMemo, useState } from "react";
import {
  toJalaali,
  toGregorian,
  jalaaliMonthLength,
} from "jalaali-js";

import {
  FiCalendar,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiPlus,
} from "react-icons/fi";

import EventModal from "../components/EventModal";
import EventList from "../components/EventList";
import { useCalendarEvents } from "../hooks/useCalendarEvents";
import type { CalendarEvent } from "../types/calendar";

type CalendarDay = {
  day: number;
  dateKey: string;
};

const weekDays = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
];

const jalaaliMonthNames = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

const toDateKey = (year: number, month: number, day: number) =>
  `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

function CalendarPage() {
  const today = toJalaali(new Date());

  const todayKey = toDateKey(today.jy, today.jm, today.jd);

  const [currentYear, setCurrentYear] = useState(today.jy);
  const [currentMonth, setCurrentMonth] = useState(today.jm);
  const [selectedDate, setSelectedDate] = useState(todayKey);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] =
    useState<CalendarEvent | null>(null);

  const {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    getEventsByDate,
  } = useCalendarEvents();

  // فقط روزهای ماه جاری
  const calendarDays = useMemo(() => {
    const firstDay = toGregorian(currentYear, currentMonth, 1);

    const startOffset =
      (new Date(
        firstDay.gy,
        firstDay.gm - 1,
        firstDay.gd
      ).getDay() + 1) %
      7;

    const monthLength = jalaaliMonthLength(
      currentYear,
      currentMonth
    );

    const days: (CalendarDay | null)[] = [];

    // خانه‌های خالی قبل از روز اول ماه
    for (let i = 0; i < startOffset; i++) {
      days.push(null);
    }

    // روزهای خود ماه از ۱ تا آخرین روز
    for (let day = 1; day <= monthLength; day++) {
      days.push({
        day,
        dateKey: toDateKey(currentYear, currentMonth, day),
      });
    }

    return days;
  }, [currentYear, currentMonth]);

  const changeMonth = (direction: number) => {
    let nextMonth = currentMonth + direction;
    let nextYear = currentYear;

    if (nextMonth > 12) {
      nextMonth = 1;
      nextYear++;
    }

    if (nextMonth < 1) {
      nextMonth = 12;
      nextYear--;
    }

    setCurrentMonth(nextMonth);
    setCurrentYear(nextYear);

    setSelectedDate(toDateKey(nextYear, nextMonth, 1));
  };

  const goToToday = () => {
    setCurrentYear(today.jy);
    setCurrentMonth(today.jm);
    setSelectedDate(todayKey);
  };

  const selectedParts = selectedDate.split("-").map(Number);

  const selectedGregorian = toGregorian(
    selectedParts[0],
    selectedParts[1],
    selectedParts[2]
  );

  const selectedWeekDay = new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
  }).format(
    new Date(
      selectedGregorian.gy,
      selectedGregorian.gm - 1,
      selectedGregorian.gd
    )
  );

  const selectedEvents = getEventsByDate(selectedDate);

  const openNewEvent = () => {
    setEditingEvent(null);
    setIsModalOpen(true);
  };

  const openEditEvent = (event: CalendarEvent) => {
    setEditingEvent(event);
    setIsModalOpen(true);
  };

  const handleSaveEvent = (
    eventData: Omit<CalendarEvent, "id">
  ) => {
    if (editingEvent) {
      updateEvent({
        ...eventData,
        id: editingEvent.id,
      });
    } else {
      addEvent(eventData);
    }

    setEditingEvent(null);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingEvent(null);
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[var(--app-bg)] px-4 py-8 text-[var(--text-primary)] transition-colors duration-300 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Page Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[var(--color-accent)]">
              <FiCalendar size={19} />
              <span className="text-sm font-medium">
                برنامه‌ریزی شخصی
              </span>
            </div>

            <h1 className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              تقویم من
            </h1>

            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              برنامه‌ها و رویدادهای روزانه‌ات را مدیریت کن.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goToToday}
              className="rounded-xl border border-[var(--border-color)] px-4 py-2.5 text-sm text-[var(--text-secondary)] transition hover:border-[var(--color-accent)]/50 hover:text-[var(--color-accent)]"
            >
              امروز
            </button>

            <button
              type="button"
              onClick={openNewEvent}
              className="flex items-center gap-2 rounded-xl bg-[var(--color-accent)] px-4 py-2.5 text-sm font-bold text-[#102D3B] transition hover:opacity-85"
            >
              <FiPlus size={17} />
              رویداد جدید
            </button>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_310px]">

          {/* Calendar */}
          <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-4 transition-colors duration-300 sm:p-6">

            {/* Month Navigation */}
            <div className="mb-7 flex items-center justify-between">
              <button
                type="button"
                onClick={() => changeMonth(-1)}
                aria-label="ماه قبل"
                className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--surface-secondary)] hover:text-[var(--color-accent)]"
              >
                <FiChevronRight size={22} />
              </button>

              <div className="text-center">
                <h2 className="text-lg font-bold text-[var(--text-primary)]">
                  {jalaaliMonthNames[currentMonth - 1]}
                </h2>

                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {currentYear}
                </p>
              </div>

              <button
                type="button"
                onClick={() => changeMonth(1)}
                aria-label="ماه بعد"
                className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--surface-secondary)] hover:text-[var(--color-accent)]"
              >
                <FiChevronLeft size={22} />
              </button>
            </div>

            {/* Week Days */}
            <div className="mb-3 grid grid-cols-7 border-b border-[var(--border-color)] pb-3">
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="py-2 text-center text-[11px] font-medium text-[var(--text-secondary)] sm:text-sm"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Only Current Month Days */}
            <div className="grid grid-cols-7 gap-y-2">
              {calendarDays.map((day, index) => {
                if (!day) {
                  return (
                    <div
                      key={`empty-${index}`}
                      className="aspect-square"
                    />
                  );
                }

                const isToday = day.dateKey === todayKey;
                const isSelected = day.dateKey === selectedDate;

                const dayEvents = events.filter(
                  (event) => event.date === day.dateKey
                );

                return (
                  <button
                    type="button"
                    key={day.dateKey}
                    onClick={() => setSelectedDate(day.dateKey)}
                    aria-label={`روز ${day.day}`}
                    aria-pressed={isSelected}
                    className={`
                      relative mx-auto flex aspect-square w-full max-w-[64px]
                      flex-col items-center justify-center rounded-xl
                      transition-all duration-200
                      ${
                        isSelected
                          ? "bg-[var(--color-accent)] font-bold text-[#102D3B]"
                          : isToday
                            ? "font-bold text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10"
                            : "text-[var(--text-primary)] hover:bg-[var(--surface-secondary)]"
                      }
                    `}
                  >
                    <span className="text-sm sm:text-base">
                      {day.day}
                    </span>

                    {dayEvents.length > 0 && (
                      <span className="absolute bottom-1.5 flex gap-1">
                        {dayEvents.slice(0, 3).map((event) => (
                          <span
                            key={event.id}
                            className="h-1 w-1 rounded-full"
                            style={{
                              backgroundColor: isSelected
                                ? "#102D3B"
                                : event.color,
                            }}
                          />
                        ))}
                      </span>
                    )}

                    {isToday && !isSelected && (
                      <span className="absolute bottom-1.5 h-1 w-1 rounded-full bg-[var(--color-accent)]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[var(--border-color)] pt-5">
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
                امروز
              </div>

              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]/30 ring-1 ring-[var(--color-accent)]" />
                روز انتخاب‌شده
              </div>

              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <span className="h-2 w-2 rounded-full bg-[#F4B860]" />
                دارای رویداد
              </div>
            </div>
          </section>

          {/* Selected Day Panel */}
          <aside className="flex flex-col gap-5">

            {/* Selected Date */}
            <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 transition-colors duration-300">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-[var(--text-secondary)]">
                    روز انتخاب‌شده
                  </p>

                  <h3 className="mt-3 text-4xl font-bold text-[var(--text-primary)]">
                    {selectedParts[2]}
                  </h3>

                  <p className="mt-2 text-sm text-[var(--color-accent)]">
                    {selectedWeekDay}
                  </p>

                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {jalaaliMonthNames[selectedParts[1] - 1]}{" "}
                    {selectedParts[0]}
                  </p>
                </div>

                <div className="rounded-xl bg-[var(--color-accent)]/10 p-3 text-[var(--color-accent)]">
                  <FiCalendar size={22} />
                </div>
              </div>

              <div className="mt-5 border-t border-[var(--border-color)] pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[var(--text-secondary)]">
                    تعداد برنامه‌ها
                  </span>

                  <span className="text-sm font-bold text-[var(--color-accent)]">
                    {selectedEvents.length.toLocaleString("fa-IR")} رویداد
                  </span>
                </div>
              </div>
            </section>

            {/* Events */}
            <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 transition-colors duration-300">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-semibold text-[var(--text-primary)]">
                  برنامه این روز
                </h3>

                <FiClock
                  className="text-[var(--color-accent)]"
                  size={18}
                />
              </div>

              <EventList
                events={selectedEvents}
                onEdit={openEditEvent}
                onDelete={deleteEvent}
              />

              <button
                type="button"
                onClick={openNewEvent}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--border-color)] py-3 text-sm text-[var(--text-secondary)] transition hover:border-[var(--color-accent)]/50 hover:text-[var(--color-accent)]"
              >
                <FiPlus size={16} />
                افزودن برنامه
              </button>
            </section>
          </aside>
        </div>
      </div>

      {/* Event Modal */}
      <EventModal
        isOpen={isModalOpen}
        selectedDate={selectedDate}
        event={editingEvent}
        onClose={closeModal}
        onSave={handleSaveEvent}
      />
    </main>
  );
}

export default CalendarPage;