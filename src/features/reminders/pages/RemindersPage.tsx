import { useEffect, useState } from "react";
import { FiBell, FiPlus } from "react-icons/fi";

import type { Reminder } from "../types/reminder";

import {
  getReminders,
  saveReminders,
} from "../services/reminderService";

import ReminderCard from "../components/ReminderCard";
import ReminderModal from "../components/ReminderModal";

const initialReminders: Reminder[] = [
  {
    id: 1,
    title: "بررسی وظایف روزانه",
    description: "",
    date: "2026-12-07",
    time: "09:00",
    isCompleted: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "تمرین برنامه‌نویسی",
    description: "",
    date: "2026-12-07",
    time: "16:00",
    isCompleted: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: "برنامه‌ریزی هفته آینده",
    description: "",
    date: "2026-12-08",
    time: "10:00",
    isCompleted: false,
    createdAt: new Date().toISOString(),
  },
];

type ReminderFormData = Omit<
  Reminder,
  "id" | "createdAt" | "isCompleted"
>;

function RemindersPage() {
  const [reminders, setReminders] = useState<Reminder[]>(() => {
    const savedReminders = getReminders();

    return localStorage.getItem("karban-reminders") !== null
      ? savedReminders
      : initialReminders;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedReminder, setSelectedReminder] =
    useState<Reminder | null>(null);

  useEffect(() => {
    saveReminders(reminders);
  }, [reminders]);

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedReminder(null);
  };

  const handleAddReminder = (data: ReminderFormData) => {
    const newReminder: Reminder = {
      ...data,
      id: Date.now(),
      isCompleted: false,
      createdAt: new Date().toISOString(),
    };

    setReminders((prev) => [...prev, newReminder]);
    closeModal();
  };

  const handleUpdateReminder = (data: ReminderFormData) => {
    if (!selectedReminder) return;

    setReminders((prev) =>
      prev.map((reminder) =>
        reminder.id === selectedReminder.id
          ? { ...reminder, ...data }
          : reminder,
      ),
    );

    closeModal();
  };

  const handleSubmit = (data: ReminderFormData) => {
    if (selectedReminder) {
      handleUpdateReminder(data);
    } else {
      handleAddReminder(data);
    }
  };

  const handleDeleteReminder = (id: number) => {
    setReminders((prev) =>
      prev.filter((reminder) => reminder.id !== id),
    );
  };

  const handleToggleReminder = (id: number) => {
    setReminders((prev) =>
      prev.map((reminder) =>
        reminder.id === id
          ? { ...reminder, isCompleted: !reminder.isCompleted }
          : reminder,
      ),
    );
  };

  const openAddModal = () => {
    setSelectedReminder(null);
    setIsModalOpen(true);
  };

  const openEditModal = (reminder: Reminder) => {
    setSelectedReminder(reminder);
    setIsModalOpen(true);
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[var(--app-bg)] p-4 text-[var(--text-primary)] transition-colors duration-300 sm:p-6 lg:p-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* عنوان صفحه */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[var(--color-accent)]/10 p-3 text-[var(--color-accent)]">
              <FiBell size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-[var(--text-primary)]">
                یادآورها
              </h1>

              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                هیچ کار مهمی رو فراموش نکن
              </p>
            </div>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center gap-2 rounded-xl bg-[var(--color-accent)] px-4 py-3 text-sm font-semibold text-[#102D3B] transition hover:brightness-110"
          >
            <FiPlus size={18} />
            یادآور جدید
          </button>
        </div>

        {/* لیست یادآورها */}
        {reminders.length > 0 ? (
          <div className="space-y-3">
            {reminders.map((reminder) => (
              <ReminderCard
                key={reminder.id}
                reminder={reminder}
                onDelete={handleDeleteReminder}
                onEdit={openEditModal}
                onToggle={handleToggleReminder}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] px-5 py-16 text-center">
            <FiBell
              className="mx-auto mb-4 text-[var(--color-accent)]"
              size={40}
            />

            <h3 className="font-semibold text-[var(--text-primary)]">
              هنوز یادآوری ثبت نکردی
            </h3>

            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              اولین یادآورت رو اضافه کن تا کاری رو فراموش نکنی.
            </p>
          </div>
        )}
      </div>

      {/* فرم یادآور */}
      {isModalOpen && (
        <ReminderModal
          key={selectedReminder?.id ?? "new-reminder"}
          reminder={selectedReminder}
          onClose={closeModal}
          onSubmit={handleSubmit}
        />
      )}
    </main>
  );
}

export default RemindersPage;