
import { FiStar } from "react-icons/fi";

interface ImageRatingProps {
  rating: number;
  onRate: (rating: number) => void;
}

function ImageRating({ rating, onRate }: ImageRatingProps) {
  return (
    <div className="flex items-center gap-1" dir="ltr">
      {Array.from({ length: 5 }, (_, index) => {
        const value = index + 1;
        const active = value <= rating;

        return (
          <button
            key={value}
            type="button"
            onClick={() => onRate(value)}
            aria-label={`امتیاز ${value} از ۵`}
            aria-pressed={rating === value}
            className={`rounded-md p-1 transition hover:scale-110 ${
              active
                ? "text-amber-400"
                : "text-[var(--text-secondary)] hover:text-amber-400"
            }`}
          >
            <FiStar
              size={19}
              className={active ? "fill-current" : ""}
            />
          </button>
        );
      })}
      <span className="mr-2 text-xs text-[var(--text-secondary)]">
        {rating ? `${rating} از ۵` : "بدون امتیاز"}
      </span>
    </div>
  );
}

export default ImageRating;
