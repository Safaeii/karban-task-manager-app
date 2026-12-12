import {
  FiTarget,
  FiTrendingUp,
  FiCalendar,
  FiTrash2,
  FiEdit2,
} from "react-icons/fi";

import type { Goal } from "../types/goal";

type GoalCardProps = {
  goal: Goal;
  onDelete: (id: number) => void;
  onEdit: (goal: Goal) => void;
};

function GoalCard({ goal, onDelete, onEdit }: GoalCardProps) {
  return (
    <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 transition hover:border-[var(--color-accent)]/40">
      <div className="mb-5 flex items-center justify-between">
        <FiTarget
          size={22}
          className="text-[var(--color-accent)]"
        />

        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-[var(--color-accent)]">
            {goal.progress}٪
          </span>

          <button
            onClick={() => onEdit(goal)}
            title="ویرایش هدف"
            className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--surface-secondary)] hover:text-[var(--color-accent)]"
          >
            <FiEdit2 size={16} />
          </button>

          <button
            onClick={() => onDelete(goal.id)}
            title="حذف هدف"
            className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-red-500/10 hover:text-red-500"
          >
            <FiTrash2 size={16} />
          </button>
        </div>
      </div>

      <h3 className="font-semibold text-[var(--text-primary)]">
        {goal.title}
      </h3>

      {goal.description && (
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          {goal.description}
        </p>
      )}

      {goal.deadline && (
        <p className="mt-3 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
          <FiCalendar size={14} />
          تاریخ پایان: {goal.deadline}
        </p>
      )}

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-[var(--surface-secondary)]">
        <div
          className="h-full rounded-full bg-[var(--color-accent)] transition-all"
          style={{ width: `${goal.progress}%` }}
        />
      </div>

      <p className="mt-3 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
        <FiTrendingUp />
        میزان پیشرفت هدف
      </p>
    </div>
  );
}

export default GoalCard;