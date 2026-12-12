
import { FiAlertCircle, FiImage, FiRefreshCw } from "react-icons/fi";

import DailyImageSlider from "../components/DailyImageSlider";
import { useDailyImages } from "../hooks/useDailyImages";
import CommentsSection from "../components/CommentsSection";
function DailyImagePage() {
  const {
    images,
    activeIndex,
    currentImage,
    loading,
    error,
    isPaused,
    setIsPaused,
    nextImage,
    previousImage,
    selectImage,
  } = useDailyImages();

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[var(--app-bg)] px-4 py-12 text-[var(--text-primary)] transition-colors duration-300 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <section className="mb-10 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--color-accent)]">
            <FiImage size={17} />
            تصویر روز کاربان
          </div>

          <h1 className="mb-4 text-3xl font-black sm:text-4xl lg:text-5xl">
            تصویر روز
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-8 text-[var(--text-secondary)] sm:text-base">
            هر روز یک تصویر تازه از زیبایی‌های جهان.
          </p>
        </section>

        {loading ? (
          <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 rounded-3xl border border-[var(--border-color)] bg-[var(--surface)]">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[var(--border-color)] border-t-[var(--color-accent)]" />
            <p className="text-sm text-[var(--text-secondary)]">
              در حال دریافت تصاویر...
            </p>
          </div>
        ) : error ? (
          <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] px-5 text-center">
            <FiAlertCircle size={42} className="text-[var(--color-accent)]" />
            <p className="font-semibold">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="flex items-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-3 font-bold text-[#102D3B] transition hover:opacity-90"
            >
              <FiRefreshCw size={17} />
              تلاش مجدد
            </button>
          </div>
        ) : (
          <DailyImageSlider
            images={images}
            activeIndex={activeIndex}
            currentImage={currentImage}
            isPaused={isPaused}
            onPrevious={previousImage}
            onNext={nextImage}
            onSelect={selectImage}
            onTogglePause={() => setIsPaused((previous) => !previous)}
            onPause={() => setIsPaused(true)}
            onResume={() => setIsPaused(false)}
          />
        )}

        <p className="mt-7 text-center text-xs leading-7 text-[var(--text-secondary)]">
          تصاویر از Wikimedia Commons دریافت می‌شوند. مجوز و اطلاعات هر
          تصویر در صفحه منبع آن قابل مشاهده است.
        </p>
      </div>
      <CommentsSection />
    </main>
  );
}

export default DailyImagePage;
