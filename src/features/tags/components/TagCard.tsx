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
    <div className="group relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 backdrop-blur-[3px] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/30 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]">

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
          <h3 className="truncate font-bold text-[var(--text-primary)]">
            {tag.name}
          </h3>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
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
      <div className="my-5 border-t border-[var(--border-color)]" />

      {/* دکمه‌ها */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onEdit(tag)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/10 px-3 py-2.5 text-sm font-medium text-[var(--color-accent)] transition hover:border-[var(--color-accent)]/40 hover:bg-[var(--color-accent)]/15"
        >
          <FiEdit2 size={16} />
          ویرایش
        </button>

        <button
          type="button"
          onClick={() => onDelete(tag.id)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-500/15 bg-red-500/[0.06] px-3 py-2.5 text-sm font-medium text-red-500 transition hover:border-red-500/30 hover:bg-red-500/10"
        >
          <FiTrash2 size={16} />
          حذف
        </button>
      </div>
    </div>
  );
}

export default TagCard;