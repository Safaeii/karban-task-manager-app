
interface SliderIndicatorsProps {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
}

function SliderIndicators({
  count,
  activeIndex,
  onSelect,
}: SliderIndicatorsProps) {
  if (count <= 1) return null;

  return (
    <div
      className="flex items-center justify-center gap-2"
      dir="ltr"
      aria-label="انتخاب تصویر"
    >
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          onClick={() => onSelect(index)}
          aria-label={`رفتن به تصویر ${index + 1}`}
          aria-current={activeIndex === index ? "true" : undefined}
          className={`h-2 rounded-full transition-all duration-300 ${
            activeIndex === index
              ? "w-7 bg-[var(--color-accent)]"
              : "w-2 bg-white/50 hover:bg-white/80"
          }`}
        />
      ))}
    </div>
  );
}

export default SliderIndicators;
