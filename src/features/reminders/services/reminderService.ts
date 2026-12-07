
import type { Reminder } from "../types/reminder";

const STORAGE_KEY = "karban-reminders";

export const getReminders = (): Reminder[] => {
  try {
    const savedReminders = localStorage.getItem(STORAGE_KEY);

    return savedReminders
      ? (JSON.parse(savedReminders) as Reminder[])
      : [];
  } catch {
    return [];
  }
};

export const saveReminders = (reminders: Reminder[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reminders));
};

export const addReminder = (reminder: Reminder): void => {
  const reminders = getReminders();

  saveReminders([...reminders, reminder]);
};

export const updateReminder = (
  id: number,
  updates: Partial<Reminder>,
): Reminder[] => {
  const reminders = getReminders();

  const updatedReminders = reminders.map((reminder) =>
    reminder.id === id
      ? { ...reminder, ...updates }
      : reminder,
  );

  saveReminders(updatedReminders);

  return updatedReminders;
};

export const deleteReminder = (id: number): Reminder[] => {
  const reminders = getReminders();

  const updatedReminders = reminders.filter(
    (reminder) => reminder.id !== id,
  );

  saveReminders(updatedReminders);

  return updatedReminders;
};
