
import type { ImageCategory } from "../types/imageFeatures";

interface ImageCategoriesProps {
  selected: ImageCategory | "all" | "favorites";
  onChange: (category: ImageCategory | "all" | "favorites") => void;
}

const categories: {
  id: ImageCategory | "all" | "favorites";
  title: string;
}[] = [
  { id: "all", title: "همه تصاویر" },
  { id: "favorites", title: "علاقه‌مندی‌ها" },
  { id: "nature", title: "طبیعت" },
  { id: "architecture", title: "معماری" },
  { id: "animals", title: "حیوانات" },
  { id: "space", title: "فضا" },
  { id: "art", title: "هنر" },
];

function ImageCategories({
  selected,
  onChange,
}: ImageCategoriesProps) {
  return (
    <div className="flex flex-wrap gap-2" dir="rtl">
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => onChange(category.id)}
          aria-pressed={selected === category.id}
          className={`rounded-xl border px-4 py-2 text-sm transition ${
            selected === category.id
              ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[#102D3B]"
              : "border-[var(--border-color)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          }`}
        >
          {category.title}
        </button>
      ))}
    </div>
  );
}

export default ImageCategories;
