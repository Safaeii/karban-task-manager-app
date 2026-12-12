import type { Category } from "../types/category";

import {
  FiEdit2,
  FiTrash2,
  FiBriefcase,
  FiBookOpen,
  FiHeart,
  FiDollarSign,
  FiUser,
  FiFolder,
} from "react-icons/fi";

interface CategoryCardProps {
  category: Category;
  taskCount: number;
  onEdit: (category: Category) => void;
  onDelete: (categoryId: string) => void;
}

const categoryIcons = {
  briefcase: FiBriefcase,
  "book-open": FiBookOpen,
  "heart-pulse": FiHeart,
  wallet: FiDollarSign,
  user: FiUser,
  folder: FiFolder,
};

function CategoryCard({
  category,
  taskCount,
  onEdit,
  onDelete,
}: CategoryCardProps) {
  const Icon =
    categoryIcons[category.icon as keyof typeof categoryIcons] ??
    FiFolder;

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 shadow-sm backdrop-blur-[3px] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/30 hover:shadow-xl">
      {/* نوار رنگی دسته‌بندی */}
      <div
        className="absolute right-0 top-0 h-full w-1 opacity-70 transition-opacity group-hover:opacity-100"
        style={{ backgroundColor: category.color }}
      />

      {/* آیکون و اطلاعات دسته‌بندی */}
      <div className="flex items-center gap-3">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)]"
          style={{
            backgroundColor: `${category.color}20`,
            color: category.color,
          }}
        >
          <Icon size={22} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate font-bold text-[var(--text-primary)]">
            {category.name}
          </h3>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {taskCount.toLocaleString("fa-IR")} وظیفه
          </p>
        </div>
      </div>

      {/* جداکننده */}
      <div className="my-5 border-t border-[var(--border-color)]" />

      {/* دکمه‌های عملیات */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onEdit(category)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/10 px-3 py-2.5 text-sm font-medium text-[var(--color-accent)] transition hover:border-[var(--color-accent)]/40 hover:bg-[var(--color-accent)]/15"
        >
          <FiEdit2 size={15} />
          ویرایش
        </button>

        <button
          type="button"
          onClick={() => onDelete(category.id)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-500/15 bg-red-500/[0.06] px-3 py-2.5 text-sm font-medium text-red-500 transition hover:border-red-500/30 hover:bg-red-500/10"
        >
          <FiTrash2 size={15} />
          حذف
        </button>
      </div>
    </div>
  );
}

export default CategoryCard;