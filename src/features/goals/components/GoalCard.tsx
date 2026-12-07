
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
    <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-[#49D6C8]/30">
      <div className="mb-5 flex items-center justify-between">
        <FiTarget size={22} className="text-[#49D6C8]" />

        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-[#49D6C8]">
            {goal.progress}٪
          </span>

          <button
            onClick={() => onEdit(goal)}
            title="ویرایش هدف"
            className="rounded-lg p-2 text-[#A9C0CA] transition hover:bg-white/10 hover:text-[#49D6C8]"
          >
            <FiEdit2 size={16} />
          </button>

          <button
            onClick={() => onDelete(goal.id)}
            title="حذف هدف"
            className="rounded-lg p-2 text-[#A9C0CA] transition hover:bg-red-500/10 hover:text-red-400"
          >
            <FiTrash2 size={16} />
          </button>
        </div>
      </div>

      <h3 className="font-semibold">{goal.title}</h3>

      {goal.description && (
        <p className="mt-2 text-sm text-[#A9C0CA]">
          {goal.description}
        </p>
      )}

      {goal.deadline && (
        <p className="mt-3 flex items-center gap-2 text-xs text-[#91AEBB]">
          <FiCalendar size={14} />
          تاریخ پایان: {goal.deadline}
        </p>
      )}

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-[#49D6C8] transition-all"
          style={{ width: `${goal.progress}%` }}
        />
      </div>

      <p className="mt-3 flex items-center gap-2 text-xs text-[#A9C0CA]">
        <FiTrendingUp />
        میزان پیشرفت هدف
      </p>
    </div>
  );
}

export default GoalCard;
