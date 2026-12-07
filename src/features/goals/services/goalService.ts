
import type { Goal } from "../types/goal";

const STORAGE_KEY = "karban-goals";

export const getGoals = (): Goal[] => {
  try {
    const savedGoals = localStorage.getItem(STORAGE_KEY);
    return savedGoals ? (JSON.parse(savedGoals) as Goal[]) : [];
  } catch {
    return [];
  }
};

export const saveGoals = (goals: Goal[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
};

export const addGoal = (goal: Goal): Goal[] => {
  const goals = getGoals();
  const updatedGoals = [...goals, goal];

  saveGoals(updatedGoals);
  return updatedGoals;
};

export const updateGoal = (
  id: number,
  updates: Partial<Goal>,
): Goal[] => {
  const goals = getGoals();

  const updatedGoals = goals.map((goal) =>
    goal.id === id ? { ...goal, ...updates } : goal,
  );

  saveGoals(updatedGoals);
  return updatedGoals;
};

export const deleteGoal = (id: number): Goal[] => {
  const goals = getGoals();
  const updatedGoals = goals.filter((goal) => goal.id !== id);

  saveGoals(updatedGoals);
  return updatedGoals;
};
