
import { useState } from "react";
import type { Tag } from "../types/tag";

import { FiTag, FiCheck, FiX } from "react-icons/fi";

interface CreateTagFormProps {
  initialTag: Tag | null;
  onSubmit: (tag: { name: string; color: string }) => void;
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

function CreateTagForm({
  initialTag,
  onSubmit,
  onCancel,
}: CreateTagFormProps) {
  const [name, setName] = useState(initialTag?.name ?? "");
  const [color, setColor] = useState(
    initialTag?.color ?? "#7DA9D8"
  );

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim()) return;

    onSubmit({
      name: name.trim(),
      color,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      dir="rtl"
      className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5 shadow-sm backdrop-blur-[3px] sm:p-6"
    >
      {/* نوار کناری */}
      <div className="absolute right-0 top-0 h-full w-1 bg-[#49D6C8]/70" />

      {/* عنوان */}
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#49D6C8]/20 bg-[#49D6C8]/10 text-[#70E8DC]">
          <FiTag size={21} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-white">
            {initialTag ? "ویرایش برچسب" : "افزودن برچسب"}
          </h2>

          <p className="mt-1 text-xs text-[#829EAA]">
            برای وظایفت یک برچسب اختصاصی بساز
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {/* نام برچسب */}
        <div>
          <label className="mb-2 block text-sm font-medium text-[#B8CCD5]">
            نام برچسب
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="مثلاً فوری"
            required
            className="w-full rounded-xl border border-white/10 bg-[#102D3B]/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#6F8C99] focus:border-[#49D6C8]/50 focus:ring-2 focus:ring-[#49D6C8]/10"
          />
        </div>

        {/* انتخاب رنگ */}
        <div>
          <label className="mb-3 block text-sm font-medium text-[#B8CCD5]">
            رنگ برچسب
          </label>

          <div className="flex flex-wrap gap-3">
            {colors.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setColor(item)}
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-200 hover:scale-110 ${
                  color === item
                    ? "scale-110 border-white shadow-[0_0_0_3px_rgba(73,214,200,0.25)]"
                    : "border-transparent"
                }`}
                style={{ backgroundColor: item }}
                aria-label={`انتخاب رنگ ${item}`}
                aria-pressed={color === item}
              >
                {color === item && (
                  <FiCheck className="text-white drop-shadow" size={18} />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* پیش‌نمایش */}
        <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#102D3B]/40 px-4 py-3">
          <span className="text-xs text-[#91AEBB]">
            پیش‌نمایش برچسب
          </span>

          <span
            className="rounded-lg border px-3 py-1.5 text-xs font-medium"
            style={{
              color,
              backgroundColor: `${color}18`,
              borderColor: `${color}45`,
            }}
          >
            {name.trim() || "نام برچسب"}
          </span>
        </div>

        {/* دکمه‌ها */}
        <div className="flex flex-col-reverse gap-3 border-t border-white/[0.08] pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-[#B8CCD5] transition hover:bg-white/[0.07]"
          >
            <FiX size={16} />
            انصراف
          </button>

          <button
            type="submit"
            disabled={!name.trim()}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#49AFA8] px-5 py-3 text-sm font-bold text-[#102D3B] transition hover:bg-[#70D5CB] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiCheck size={17} />
            {initialTag ? "ذخیره تغییرات" : "افزودن برچسب"}
          </button>
        </div>
      </div>
    </form>
  );
}

export default CreateTagForm;
