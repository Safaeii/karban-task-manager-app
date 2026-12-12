
import type { ImageFeatureStorage } from "../types/imageFeatures";

const STORAGE_KEY = "karban-daily-image-features";

const defaultStorage: ImageFeatureStorage = {
  favorites: [],
  ratings: {},
};

export function getImageFeatureStorage(): ImageFeatureStorage {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return defaultStorage;

    const parsed: unknown = JSON.parse(saved);

    if (
      typeof parsed !== "object" ||
      parsed === null ||
      !("favorites" in parsed) ||
      !("ratings" in parsed) ||
      !Array.isArray(parsed.favorites) ||
      typeof parsed.ratings !== "object" ||
      parsed.ratings === null ||
      Array.isArray(parsed.ratings)
    ) {
      return defaultStorage;
    }

    return {
      favorites: parsed.favorites.filter(
        (id): id is string => typeof id === "string"
      ),
      ratings: Object.fromEntries(
        Object.entries(parsed.ratings).filter(
          ([, rating]) =>
            typeof rating === "number" &&
            Number.isInteger(rating) &&
            rating >= 1 &&
            rating <= 5
        )
      ),
    };
  } catch {
    return defaultStorage;
  }
}

function saveStorage(storage: ImageFeatureStorage): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(storage));
}

export function toggleFavorite(imageId: string): ImageFeatureStorage {
  const storage = getImageFeatureStorage();

  const isFavorite = storage.favorites.includes(imageId);

  const updated: ImageFeatureStorage = {
    ...storage,
    favorites: isFavorite
      ? storage.favorites.filter((id) => id !== imageId)
      : [...storage.favorites, imageId],
  };

  saveStorage(updated);

  return updated;
}

export function saveImageRating(
  imageId: string,
  rating: number
): ImageFeatureStorage {
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return getImageFeatureStorage();
  }

  const storage = getImageFeatureStorage();

  const updated: ImageFeatureStorage = {
    ...storage,
    ratings: {
      ...storage.ratings,
      [imageId]: rating,
    },
  };

  saveStorage(updated);

  return updated;
}
