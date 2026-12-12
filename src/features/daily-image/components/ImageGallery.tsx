
import { FiImage } from "react-icons/fi";
import type { DailyImage } from "../types/dailyImage";
import type { ImageCategory } from "../types/imageFeatures";
import FavoriteButton from "./FavoriteButton";
import ImageCategories from "./ImageCategories";
import ImageRating from "./ImageRating";
import ShareImage from "./ShareImage";

interface ImageGalleryProps {
  images: DailyImage[];
  favorites: string[];
  ratings: Record<string, number>;
  selectedCategory: ImageCategory | "all" | "favorites";
  onCategoryChange: (
    category: ImageCategory | "all" | "favorites"
  ) => void;
  onToggleFavorite: (imageId: string) => void;
  onRate: (imageId: string, rating: number) => void;
  onSelectImage: (image: DailyImage) => void;
}

function getImageId(image: DailyImage) {
  return image.pageUrl || image.imageUrl;
}

function getCategory(image: DailyImage): ImageCategory | null {
  const content = `${image.title} ${image.description}`.toLowerCase();

  if (/animal|wildlife|bird|cat|dog|حیوان|پرنده|گربه|سگ/.test(content)) {
    return "animals";
  }

  if (/space|galaxy|planet|moon|star|فضا|کهکشان|سیاره|ماه/.test(content)) {
    return "space";
  }

  if (/architecture|building|bridge|city|معماری|ساختمان|پل|شهر/.test(content)) {
    return "architecture";
  }

  if (/art|painting|sculpture|museum|هنر|نقاشی|مجسمه/.test(content)) {
    return "art";
  }

  if (/nature|landscape|forest|mountain|sea|river|طبیعت|جنگل|کوه|دریا/.test(content)) {
    return "nature";
  }

  return null;
}

function ImageGallery({
  images,
  favorites,
  ratings,
  selectedCategory,
  onCategoryChange,
  onToggleFavorite,
  onRate,
  onSelectImage,
}: ImageGalleryProps) {
  const filteredImages = images.filter((image) => {
    const id = getImageId(image);

    if (selectedCategory === "favorites") {
      return favorites.includes(id);
    }

    if (selectedCategory === "all") {
      return true;
    }

    return getCategory(image) === selectedCategory;
  });

  return (
    <section className="mt-14" dir="rtl">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
          <FiImage size={22} />
        </div>

        <div>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            گالری تصاویر
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            تصاویر و علاقه‌مندی‌های خودت رو مرور کن.
          </p>
        </div>
      </div>

      <div className="mb-6">
        <ImageCategories
          selected={selectedCategory}
          onChange={onCategoryChange}
        />
      </div>

      {filteredImages.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] py-12 text-center">
          <FiImage
            size={35}
            className="mx-auto mb-3 text-[var(--text-secondary)]"
          />
          <p className="text-sm text-[var(--text-secondary)]">
            تصویری در این دسته پیدا نشد.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredImages.map((image) => {
            const id = getImageId(image);
            const isFavorite = favorites.includes(id);

            return (
              <article
                key={id}
                className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--surface)]"
              >
                <button
                  type="button"
                  onClick={() => onSelectImage(image)}
                  className="block aspect-[4/3] w-full overflow-hidden bg-[var(--surface-secondary)]"
                  aria-label={`نمایش ${image.title}`}
                >
                  <img
                    src={image.imageUrl}
                    alt={image.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </button>

                <div className="space-y-4 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="line-clamp-2 text-sm font-bold text-[var(--text-primary)]">
                      {image.title}
                    </h3>

                    <FavoriteButton
                      isFavorite={isFavorite}
                      onClick={() => onToggleFavorite(id)}
                    />
                  </div>

                  <ImageRating
                    rating={ratings[id] ?? 0}
                    onRate={(rating) => onRate(id, rating)}
                  />

                  <div className="border-t border-[var(--border-color)] pt-3">
                    <ShareImage image={image} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default ImageGallery;
