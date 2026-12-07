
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
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5 shadow-sm backdrop-blur-[3px] transition-all duration-300 hover:-translate-y-1 hover:border-[#49D6C8]/30 hover:bg-white/[0.055] hover:shadow-xl">
      {/* نوار رنگی دسته‌بندی */}
      <div
        className="absolute right-0 top-0 h-full w-1 opacity-70 transition-opacity group-hover:opacity-100"
        style={{ backgroundColor: category.color }}
      />

      {/* آیکون و اطلاعات دسته‌بندی */}
      <div className="flex items-center gap-3">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10"
          style={{
            backgroundColor: `${category.color}20`,
            color: category.color,
          }}
        >
          <Icon size={22} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate font-bold text-white">
            {category.name}
          </h3>

          <p className="mt-1 text-sm text-[#91AEBB]">
            {taskCount.toLocaleString("fa-IR")} وظیفه
          </p>
        </div>
      </div>

      {/* جداکننده */}
      <div className="my-5 border-t border-white/[0.08]" />

      {/* دکمه‌های عملیات */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onEdit(category)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#49D6C8]/15 bg-[#49D6C8]/[0.07] px-3 py-2.5 text-sm font-medium text-[#70E8DC] transition hover:border-[#49D6C8]/30 hover:bg-[#49D6C8]/15"
        >
          <FiEdit2 size={15} />
          ویرایش
        </button>

        <button
          type="button"
          onClick={() => onDelete(category.id)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-400/15 bg-red-400/[0.06] px-3 py-2.5 text-sm font-medium text-red-300 transition hover:border-red-400/30 hover:bg-red-400/15"
        >
          <FiTrash2 size={15} />
          حذف
        </button>
      </div>
    </div>
  );
}

export default CategoryCard;
