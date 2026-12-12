import { useState } from "react";
import type { Category } from "../types/category";

import {
  FiBriefcase,
  FiBookOpen,
  FiHeart,
  FiDollarSign,
  FiUser,
  FiFolder,
  FiCheck,
  FiX,
} from "react-icons/fi";

interface CreateCategoryFormProps {
  initialCategory: Category | null;
  onSubmit: (category: {
    name: string;
    color: string;
    icon: string;
  }) => void;
  onCancel: () => void;
}

const colors = [
  "#7DA9D8",
  "#9B8AD8",
  "#70B58A",
  "#E5B65C",
  "#D58BA8",
  "#E07A5F",
  "#5BA4A4",
  "#8493A5",
];

const categoryIcons = [
  { name: "briefcase", Icon: FiBriefcase },
  { name: "book-open", Icon: FiBookOpen },
  { name: "heart-pulse", Icon: FiHeart },
  { name: "wallet", Icon: FiDollarSign },
  { name: "user", Icon: FiUser },
  { name: "folder", Icon: FiFolder },
];

function CreateCategoryForm({
  initialCategory,
  onSubmit,
  onCancel,
}: CreateCategoryFormProps) {
  const [name, setName] = useState(initialCategory?.name ?? "");
  const [color, setColor] = useState(
    initialCategory?.color ?? "#7DA9D8"
  );
  const [icon, setIcon] = useState(
    initialCategory?.icon ?? "folder"
  );

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim()) return;

    onSubmit({
      name: name.trim(),
      color,
      icon,
    });
  }

  const fieldClass =
    "w-full rounded-xl border border-[var(--border-color)] bg-[var(--surface-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/10";

  const labelClass =
    "mb-2 block text-sm font-medium text-[var(--text-primary)]";

  return (
    <form
      onSubmit={handleSubmit}
      dir="rtl"
      className="relative w-full space-y-5 overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 shadow-sm backdrop-blur-[3px] transition-colors duration-300 sm:p-6"
    >
      {/* نوار کناری */}
      <div className="absolute right-0 top-0 h-full w-1 bg-[var(--color-accent)]/70" />

      {/* عنوان */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
          <FiFolder size={21} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            {initialCategory
              ? "ویرایش دسته‌بندی"
              : "افزودن دسته‌بندی"}
          </h2>

          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            دسته‌بندی‌های اختصاصی برای مدیریت بهتر وظایف بساز
          </p>
        </div>
      </div>

      {/* نام دسته‌بندی */}
      <div>
        <label className={labelClass}>
          نام دسته‌بندی
        </label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="مثلاً پروژه‌های کاری"
          required
          className={fieldClass}
        />
      </div>

      {/* رنگ دسته‌بندی */}
      <div>
        <label className="mb-3 block text-sm font-medium text-[var(--text-primary)]">
          رنگ دسته‌بندی
        </label>

        <div className="flex flex-wrap items-center gap-3">
          {colors.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setColor(item)}
              className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition hover:scale-110 ${
                color === item
                  ? "scale-110 border-[var(--text-primary)] shadow-[0_0_0_3px_rgba(73,214,200,0.2)]"
                  : "border-transparent"
              }`}
              style={{ backgroundColor: item }}
              aria-label={`انتخاب رنگ ${item}`}
              aria-pressed={color === item}
            >
              {color === item && (
                <FiCheck size={17} className="text-white drop-shadow" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* آیکون دسته‌بندی */}
      <div>
        <label className="mb-3 block text-sm font-medium text-[var(--text-primary)]">
          آیکون دسته‌بندی
        </label>

        <div className="flex flex-wrap gap-3">
          {categoryIcons.map(({ name: iconName, Icon }) => (
            <button
              key={iconName}
              type="button"
              onClick={() => setIcon(iconName)}
              className={`flex h-11 w-11 items-center justify-center rounded-xl border transition ${
                icon === iconName
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
                  : "border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--surface-secondary)]"
              }`}
              aria-label={`انتخاب آیکون ${iconName}`}
              aria-pressed={icon === iconName}
            >
              <Icon size={20} />
            </button>
          ))}
        </div>
      </div>

      {/* پیش‌نمایش */}
      <div className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--surface-secondary)] px-4 py-3">
        <span className="text-xs text-[var(--text-secondary)]">
          پیش‌نمایش دسته‌بندی
        </span>

        <div
          className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium"
          style={{
            color,
            backgroundColor: `${color}18`,
            borderColor: `${color}45`,
          }}
        >
          {(() => {
            const SelectedIcon =
              categoryIcons.find((item) => item.name === icon)?.Icon ??
              FiFolder;

            return <SelectedIcon size={15} />;
          })()}

          {name.trim() || "نام دسته‌بندی"}
        </div>
      </div>

      {/* دکمه‌ها */}
      <div className="flex flex-col-reverse gap-3 border-t border-[var(--border-color)] pt-5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--surface-secondary)] px-5 py-3 text-sm font-medium text-[var(--text-secondary)] transition hover:brightness-95"
        >
          <FiX size={16} />
          انصراف
        </button>

        <button
          type="submit"
          disabled={!name.trim()}
          className="flex items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[#102D3B] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <FiCheck size={17} />
          {initialCategory
            ? "ذخیره تغییرات"
            : "افزودن دسته‌بندی"}
        </button>
      </div>
    </form>
  );
}

export default CreateCategoryForm;