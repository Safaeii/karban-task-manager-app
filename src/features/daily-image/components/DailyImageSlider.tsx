
import {
  FiCamera,
  FiExternalLink,
} from "react-icons/fi";

import type { DailyImage } from "../types/dailyImage";
import SliderControls from "./SliderControls";
import SliderIndicators from "./SliderIndicators";

interface DailyImageSliderProps {
  images: DailyImage[];
  activeIndex: number;
  currentImage: DailyImage | null;
  isPaused: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
  onTogglePause: () => void;
  onPause: () => void;
  onResume: () => void;
}

function DailyImageSlider({
  images,
  activeIndex,
  currentImage,
  isPaused,
  onPrevious,
  onNext,
  onSelect,
  onTogglePause,
  onPause,
  onResume,
}: DailyImageSliderProps) {
  if (!currentImage) return null;

  return (
    <section
      className="overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] shadow-xl"
      onMouseEnter={onPause}
      onMouseLeave={onResume}
      onFocus={onPause}
      onBlur={onResume}
    >
      {/* تصویر کاملاً بدون نوشته و دکمه */}
      <div className="aspect-[16/10] overflow-hidden bg-[var(--surface-secondary)] sm:aspect-[16/9]">
        <img
          key={currentImage.imageUrl}
          src={currentImage.imageUrl}
          alt={currentImage.title}
          className="h-full w-full object-cover transition duration-700"
        />
      </div>

      {/* کنترل‌ها زیر تصویر */}
      <div className="flex flex-col gap-5 p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SliderControls
            onPrevious={onPrevious}
            onNext={onNext}
            isPaused={isPaused}
            onTogglePause={onTogglePause}
            disabled={images.length < 2}
          />

          <SliderIndicators
            count={images.length}
            activeIndex={activeIndex}
            onSelect={onSelect}
          />

          <span className="rounded-xl border border-[var(--border-color)] px-3 py-2 text-xs text-[var(--text-secondary)]">
            {activeIndex + 1} / {images.length}
          </span>
        </div>

        <div>
          <h2 className="mb-2 text-xl font-bold sm:text-2xl">
            {currentImage.title}
          </h2>

          <p className="text-sm leading-7 text-[var(--text-secondary)]">
            {currentImage.description || currentImage.title}
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--border-color)] pt-5 text-sm text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            {currentImage.artist && (
              <span className="flex items-center gap-2">
                <FiCamera size={16} />
                {currentImage.artist}
              </span>
            )}

            {currentImage.license && (
              <span>{currentImage.license}</span>
            )}
          </div>

          {currentImage.pageUrl && (
            <a
              href={currentImage.pageUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[var(--color-accent)] transition hover:opacity-75"
            >
              منبع تصویر
              <FiExternalLink size={15} />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export default DailyImageSlider;
