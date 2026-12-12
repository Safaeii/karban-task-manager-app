
import { useState } from "react";
import type { ImageFeatureStorage } from "../types/imageFeatures";
import {
  getImageFeatureStorage,
  toggleFavorite as toggleFavoriteStorage,
  saveImageRating,
} from "../services/imageStorageService";

export function useImageFavorites() {
  const [storage, setStorage] = useState<ImageFeatureStorage>(
    getImageFeatureStorage
  );

  const toggleFavorite = (imageId: string) => {
    const updated = toggleFavoriteStorage(imageId);
    setStorage(updated);
  };

  const rateImage = (imageId: string, rating: number) => {
    const updated = saveImageRating(imageId, rating);
    setStorage(updated);
  };

  const isFavorite = (imageId: string) =>
    storage.favorites.includes(imageId);

  const getRating = (imageId: string) =>
    storage.ratings[imageId] ?? 0;

  return {
    favorites: storage.favorites,
    ratings: storage.ratings,
    toggleFavorite,
    rateImage,
    isFavorite,
    getRating,
  };
}
