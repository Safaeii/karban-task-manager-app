
import { useState } from "react";
import {
  FiCheck,
  FiShare2,
} from "react-icons/fi";

import type { DailyImage } from "../types/dailyImage";

interface ShareImageProps {
  image: DailyImage;
}

function ShareImage({ image }: ShareImageProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: image.title,
      text: image.description || image.title,
      url: image.pageUrl || image.imageUrl,
    };

    try {
      if (typeof navigator.share === "function") {
        await navigator.share(shareData);
        return;
      }

      await navigator.clipboard.writeText(shareData.url);
      setCopied(true);

      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      try {
        await navigator.clipboard.writeText(shareData.url);
        setCopied(true);

        window.setTimeout(() => setCopied(false), 2000);
      } catch {
        setCopied(false);
      }
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--text-secondary)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
    >
      {copied ? (
        <FiCheck size={17} />
      ) : (
        <FiShare2 size={17} />
      )}

      {copied ? "لینک کپی شد" : "اشتراک‌گذاری"}
    </button>
  );
}

export default ShareImage;
