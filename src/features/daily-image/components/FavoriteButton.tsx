
import { FiHeart } from "react-icons/fi";

interface FavoriteButtonProps {
  isFavorite: boolean;
  onClick: () => void;
  className?: string;
}

function FavoriteButton({
  isFavorite,
  onClick,
  className = "",
}: FavoriteButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isFavorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
      aria-pressed={isFavorite}
      title={isFavorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-color)] transition hover:scale-105 ${
        isFavorite
          ? "bg-rose-500/10 text-rose-500"
          : "bg-[var(--surface)] text-[var(--text-secondary)] hover:text-rose-500"
      } ${className}`}
    >
      <FiHeart
        size={19}
        className={isFavorite ? "fill-current" : ""}
      />
    </button>
  );
}

export default FavoriteButton;
