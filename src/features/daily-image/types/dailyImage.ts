
export interface DailyImage {
  title: string;
  imageUrl: string;
  pageUrl: string;
  artist: string;
  license: string;
  description: string;
}

export interface WikimediaMetadata {
  value?: string;
}

export interface WikimediaImageInfo {
  thumburl?: string;
  url?: string;
  descriptionurl?: string;
  extmetadata?: {
    Artist?: WikimediaMetadata;
    LicenseShortName?: WikimediaMetadata;
    ImageDescription?: WikimediaMetadata;
  };
}

export interface WikimediaPage {
  title: string;
  imageinfo?: WikimediaImageInfo[];
}

export interface WikimediaResponse {
  query?: {
    pages?: Record<string, WikimediaPage>;
  };
}
