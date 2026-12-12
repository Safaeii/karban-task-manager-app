
import { useEffect } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import type { DailyImage } from "../types/dailyImage";

interface ImageViewerProps {
  image: DailyImage;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

function ImageViewer({
  image,
  onClose,
  onPrevious,
  onNext,
}: ImageViewerProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onNext();
      if (event.key === "ArrowRight") onPrevious();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, onNext, onPrevious]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="نمایش تمام‌صفحه تصویر"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="بستن تصویر"
        className="absolute right-5 top-5 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
      >
        <FiX size={24} />
      </button>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onPrevious();
        }}
        aria-label="تصویر قبلی"
        className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:right-8"
      >
        <FiChevronRight size={27} />
      </button>

      <img
        src={image.imageUrl}
        alt={image.title}
        onClick={(event) => event.stopPropagation()}
        className="max-h-[88vh] max-w-full rounded-xl object-contain"
      />

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
        aria-label="تصویر بعدی"
        className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:left-8"
      >
        <FiChevronLeft size={27} />
      </button>
    </div>
  );
}

export default ImageViewer;
