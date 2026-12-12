
import type {
  DailyImage,
  WikimediaResponse,
} from "../types/dailyImage";

const API_URL = "https://commons.wikimedia.org/w/api.php";

const searchTerms = [
  "nature landscape forest mountain waterfall ocean",
  "architecture buildings bridges historic architecture",
  "animals wildlife birds mammals",
  "space galaxy nebula planets astronomy",
  "art painting sculpture artwork",
];

function cleanText(value?: string): string {
  if (!value) return "";

  return value
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#39;/g, "'")
    .trim();
}

async function fetchImagesByCategory(
  searchTerm: string
): Promise<DailyImage[]> {
  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: searchTerm,
    gsrnamespace: "6",
    gsrlimit: "15",
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "1600",
    iiextmetadatalanguage: "en",
    iiextmetadatafilter:
      "Artist|LicenseShortName|ImageDescription",
    format: "json",
    origin: "*",
  });

  const response = await fetch(`${API_URL}?${params}`);

  if (!response.ok) {
    throw new Error("خطا در دریافت تصاویر از Wikimedia");
  }

  const data: WikimediaResponse = await response.json();

  const pages = Object.values(data.query?.pages ?? {});

  return pages
    .map((page): DailyImage | null => {
      const info = page.imageinfo?.[0];
      const imageUrl = info?.thumburl || info?.url;

      if (!imageUrl) return null;

      return {
        title: page.title
          .replace(/^File:/, "")
          .replace(/_/g, " "),
        imageUrl,
        pageUrl: info.descriptionurl || "",
        artist: cleanText(info.extmetadata?.Artist?.value),
        license: cleanText(
          info.extmetadata?.LicenseShortName?.value
        ),
        description: cleanText(
          info.extmetadata?.ImageDescription?.value
        ),
      };
    })
    .filter((image): image is DailyImage => image !== null);
}

export async function fetchDailyImages(): Promise<DailyImage[]> {
  const results = await Promise.all(
    searchTerms.map((term) =>
      fetchImagesByCategory(term).catch(() => [])
    )
  );

  const uniqueImages = new Map<string, DailyImage>();

  results.flat().forEach((image) => {
    const id = image.pageUrl || image.imageUrl;

    if (!uniqueImages.has(id)) {
      uniqueImages.set(id, image);
    }
  });

  const images = Array.from(uniqueImages.values());

  if (images.length === 0) {
    throw new Error("تصویری پیدا نشد");
  }

  return images;
}
