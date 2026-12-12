import { useEffect, useState } from "react";
import { FiTarget, FiPlus } from "react-icons/fi";

import type { Goal } from "../types/goal";

import {
  getGoals,
  saveGoals,
} from "../services/goalService";

import GoalCard from "../components/GoalCard";
import GoalModal from "../components/GoalModal";

const initialGoals: Goal[] = [
  {
    id: 1,
    title: "یادگیری برنامه‌نویسی",
    description: "تقویت مهارت‌های فرانت‌اند",
    deadline: "",
    progress: 65,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "افزایش بهره‌وری",
    description: "مدیریت بهتر زمان و کارها",
    deadline: "",
    progress: 40,
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: "مطالعه روزانه",
    description: "اختصاص زمان مشخص به مطالعه",
    deadline: "",
    progress: 80,
    createdAt: new Date().toISOString(),
  },
];

type GoalFormData = Omit<Goal, "id" | "createdAt">;

function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>(() => {
    const savedGoals = getGoals();

    const hasSavedGoals =
      localStorage.getItem("karban-goals") !== null;

    return hasSavedGoals ? savedGoals : initialGoals;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);

  useEffect(() => {
    saveGoals(goals);
  }, [goals]);

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedGoal(null);
  };

  const handleAddGoal = (data: GoalFormData) => {
    const newGoal: Goal = {
      ...data,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };

    setGoals((prev) => [...prev, newGoal]);
    closeModal();
  };

  const handleUpdateGoal = (data: GoalFormData) => {
    if (!selectedGoal) return;

    setGoals((prev) =>
      prev.map((goal) =>
        goal.id === selectedGoal.id
          ? { ...goal, ...data }
          : goal,
      ),
    );

    closeModal();
  };

  const handleSubmit = (data: GoalFormData) => {
    if (selectedGoal) {
      handleUpdateGoal(data);
    } else {
      handleAddGoal(data);
    }
  };

  const handleDeleteGoal = (id: number) => {
    setGoals((prev) => prev.filter((goal) => goal.id !== id));
  };

  const openAddModal = () => {
    setSelectedGoal(null);
    setIsModalOpen(true);
  };

  const openEditModal = (goal: Goal) => {
    setSelectedGoal(goal);
    setIsModalOpen(true);
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[var(--app-bg)] p-4 text-[var(--text-primary)] transition-colors duration-300 sm:p-6 lg:p-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[var(--color-accent)]/10 p-3 text-[var(--color-accent)]">
              <FiTarget size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-[var(--text-primary)]">
                اهداف من
              </h1>

              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                هدف‌گذاری کن و پیشرفتت رو دنبال کن
              </p>
            </div>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center gap-2 rounded-xl bg-[var(--color-accent)] px-4 py-3 text-sm font-semibold text-[#102D3B] transition hover:brightness-110"
          >
            <FiPlus size={18} />
            هدف جدید
          </button>
        </div>

        {/* Goals */}
        {goals.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {goals.map((goal) => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onDelete={handleDeleteGoal}
                onEdit={openEditModal}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] px-5 py-16 text-center">
            <FiTarget
              className="mx-auto mb-4 text-[var(--color-accent)]"
              size={40}
            />

            <h3 className="font-semibold text-[var(--text-primary)]">
              هنوز هدفی ثبت نکردی
            </h3>

            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              اولین هدفت رو بساز و برای رسیدن بهش قدم بردار.
            </p>
          </div>
        )}
      </div>

      {/* Goal Modal */}
      {isModalOpen && (
        <GoalModal
          key={selectedGoal?.id ?? "new-goal"}
          goal={selectedGoal}
          onClose={closeModal}
          onSubmit={handleSubmit}
        />
      )}
    </main>
  );
}

export default GoalsPage;