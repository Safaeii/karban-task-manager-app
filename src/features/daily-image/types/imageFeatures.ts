
export type ImageCategory =
  | "nature"
  | "architecture"
  | "animals"
  | "space"
  | "art";

export interface ImageRating {
  imageId: string;
  rating: number;
}

export interface ImageFeatureStorage {
  favorites: string[];
  ratings: Record<string, number>;
}

export interface ImageCategoryOption {
  id: ImageCategory;
  title: string;
  description: string;
}
