
import type { Tag } from "../types/tag";
import { FiEdit2, FiTrash2, FiTag } from "react-icons/fi";

interface TagCardProps {
  tag: Tag;
  taskCount: number;
  onEdit: (tag: Tag) => void;
  onDelete: (tagId: string) => void;
}

function TagCard({
  tag,
  taskCount,
  onEdit,
  onDelete,
}: TagCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-[3px] transition-all duration-300 hover:-translate-y-1 hover:border-[#49D6C8]/30 hover:bg-white/[0.055] hover:shadow-[0_8px_30px_rgba(0,0,0,0.15)]">

      {/* نوار رنگی برچسب */}
      <div
        className="absolute right-0 top-0 h-full w-1 opacity-70 transition-opacity group-hover:opacity-100"
        style={{ backgroundColor: tag.color }}
      />

      <div className="flex items-center gap-3">
        {/* آیکون */}
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border"
          style={{
            backgroundColor: `${tag.color}18`,
            color: tag.color,
            borderColor: `${tag.color}35`,
          }}
        >
          <FiTag size={22} />
        </div>

        {/* اطلاعات */}
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-bold text-white">
            {tag.name}
          </h3>

          <p className="mt-1 text-sm text-[#91AEBB]">
            {taskCount.toLocaleString("fa-IR")} وظیفه
          </p>
        </div>

        {/* نشان رنگ */}
        <div
          className="h-3 w-3 shrink-0 rounded-full"
          style={{
            backgroundColor: tag.color,
            boxShadow: `0 0 10px ${tag.color}70`,
          }}
        />
      </div>

      {/* جداکننده */}
      <div className="my-5 border-t border-white/[0.08]" />

      {/* دکمه‌ها */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onEdit(tag)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#49D6C8]/15 bg-[#49D6C8]/[0.07] px-3 py-2.5 text-sm font-medium text-[#70D5CB] transition hover:border-[#49D6C8]/30 hover:bg-[#49D6C8]/15"
        >
          <FiEdit2 size={16} />
          ویرایش
        </button>

        <button
          type="button"
          onClick={() => onDelete(tag.id)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-400/10 bg-red-400/[0.06] px-3 py-2.5 text-sm font-medium text-red-400 transition hover:border-red-400/25 hover:bg-red-400/15"
        >
          <FiTrash2 size={16} />
          حذف
        </button>
      </div>
    </div>
  );
}

export default TagCard;
