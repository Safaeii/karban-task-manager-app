
import {
  FiChevronLeft,
  FiChevronRight,
  FiPause,
  FiPlay,
} from "react-icons/fi";

interface SliderControlsProps {
  onPrevious: () => void;
  onNext: () => void;
  isPaused: boolean;
  onTogglePause: () => void;
  disabled?: boolean;
}

function SliderControls({
  onPrevious,
  onNext,
  isPaused,
  onTogglePause,
  disabled = false,
}: SliderControlsProps) {
  const buttonClass =
    "flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-[#102D3B]/65 text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#49D6C8]/60 hover:bg-[#183B4B]/90 hover:text-[#49D6C8] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div
      className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#102D3B]/35 p-1.5 shadow-lg backdrop-blur-md"
      dir="ltr"
    >
      <button
        type="button"
        onClick={onPrevious}
        disabled={disabled}
        aria-label="تصویر قبلی"
        className={buttonClass}
      >
        <FiChevronLeft size={21} />
      </button>

      <button
        type="button"
        onClick={onTogglePause}
        disabled={disabled}
        aria-label={isPaused ? "ادامه اسلایدر" : "توقف اسلایدر"}
        className={`${buttonClass} ${
          isPaused
            ? "border-[#49D6C8]/50 bg-[#49D6C8]/15 text-[#70E8DC]"
            : ""
        }`}
      >
        {isPaused ? <FiPlay size={17} /> : <FiPause size={17} />}
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={disabled}
        aria-label="تصویر بعدی"
        className={buttonClass}
      >
        <FiChevronRight size={21} />
      </button>
    </div>
  );
}

export default SliderControls;
