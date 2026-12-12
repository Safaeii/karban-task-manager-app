
import { useEffect, useState } from "react";
import type { DailyImage } from "../types/dailyImage";
import { fetchDailyImages } from "../services/dailyImageService";

const SLIDE_INTERVAL = 5000;

function getDailyIndex(length: number): number {
  const today = new Date();
  const dateKey = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;

  const hash = dateKey.split("").reduce(
    (total, char) => total + char.charCodeAt(0),
    0
  );

  return hash % length;
}

export function useDailyImages() {
  const [images, setImages] = useState<DailyImage[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function loadImages() {
      try {
        setLoading(true);
        setError(null);

        const result = await fetchDailyImages();

        if (ignore) return;

        setImages(result);
        setActiveIndex(getDailyIndex(result.length));
      } catch {
        if (!ignore) {
          setError("دریافت تصاویر با مشکل مواجه شد.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadImages();

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    if (loading || error || images.length < 2 || isPaused) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, SLIDE_INTERVAL);

    return () => window.clearInterval(intervalId);
  }, [loading, error, images.length, isPaused]);

  const nextImage = () => {
    setActiveIndex((current) => (current + 1) % images.length);
  };

  const previousImage = () => {
    setActiveIndex(
      (current) => (current - 1 + images.length) % images.length
    );
  };

  const selectImage = (index: number) => {
    if (index >= 0 && index < images.length) {
      setActiveIndex(index);
    }
  };

  return {
    images,
    activeIndex,
    currentImage: images[activeIndex] ?? null,
    loading,
    error,
    isPaused,
    setIsPaused,
    nextImage,
    previousImage,
    selectImage,
  };
}
