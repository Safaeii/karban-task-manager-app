
import { useState } from "react";
import {
  FiAlertCircle,
  FiImage,
  FiRefreshCw,
} from "react-icons/fi";

import DailyImageSlider from "../components/DailyImageSlider";
import CommentsSection from "../components/CommentsSection";
import FavoriteButton from "../components/FavoriteButton";
import ImageRating from "../components/ImageRating";
import ImageGallery from "../components/ImageGallery";
import ImageViewer from "../components/ImageViewer";
import ShareImage from "../components/ShareImage";

import { useDailyImages } from "../hooks/useDailyImages";
import { useImageFavorites } from "../hooks/useImageFavorites";
import type { DailyImage } from "../types/dailyImage";
import type { ImageCategory } from "../types/imageFeatures";

function getImageId(image: DailyImage) {
  return image.pageUrl || image.imageUrl;
}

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

  const {
    favorites,
    ratings,
    toggleFavorite,
    rateImage,
    isFavorite,
    getRating,
  } = useImageFavorites();

  const [selectedCategory, setSelectedCategory] = useState<
    ImageCategory | "all" | "favorites"
  >("all");

  const [viewerImage, setViewerImage] = useState<DailyImage | null>(null);

  const openViewer = (image: DailyImage) => {
    setViewerImage(image);
  };

  const closeViewer = () => {
    setViewerImage(null);
  };

  const moveViewer = (direction: "next" | "previous") => {
    if (!viewerImage || images.length === 0) return;

    const currentViewerIndex = images.findIndex(
      (image) => getImageId(image) === getImageId(viewerImage)
    );

    if (currentViewerIndex === -1) return;

    const nextIndex =
      direction === "next"
        ? (currentViewerIndex + 1) % images.length
        : (currentViewerIndex - 1 + images.length) % images.length;

    setViewerImage(images[nextIndex]);
  };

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
        ) : currentImage ? (
          <>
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

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-4">
              <div className="flex flex-wrap items-center gap-3">
                <FavoriteButton
                  isFavorite={isFavorite(getImageId(currentImage))}
                  onClick={() => toggleFavorite(getImageId(currentImage))}
                />

                <ShareImage image={currentImage} />
              </div>

              <ImageRating
                rating={getRating(getImageId(currentImage))}
                onRate={(rating) =>
                  rateImage(getImageId(currentImage), rating)
                }
              />
            </div>

            <ImageGallery
              images={images}
              favorites={favorites}
              ratings={ratings}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              onToggleFavorite={toggleFavorite}
              onRate={rateImage}
              onSelectImage={openViewer}
            />

            <CommentsSection />
          </>
        ) : null}

        <p className="mt-7 text-center text-xs leading-7 text-[var(--text-secondary)]">
          تصاویر از Wikimedia Commons دریافت می‌شوند. مجوز و اطلاعات هر
          تصویر در صفحه منبع آن قابل مشاهده است.
        </p>
      </div>

      {viewerImage && (
        <ImageViewer
          image={viewerImage}
          onClose={closeViewer}
          onPrevious={() => moveViewer("previous")}
          onNext={() => moveViewer("next")}
        />
      )}
    </main>
  );
}

export default DailyImagePage;
