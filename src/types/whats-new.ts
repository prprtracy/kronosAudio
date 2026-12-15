export interface WhatsNewItem {
  id: string;
  publicationDate?: string;
  eventStartDate?: string;
  eventEndDate?: string;
  eventTimezone?: string;
  status?: "published" | "draft";
  date: string;
  category: string;
  title: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  homeImage?: WhatsNewImage;
  slug: string;
  source?: string;
  externalUrl?: string;
  sourceUrl?: string;
  sourceLogo?: string;
  quote?: string;
  leadImages?: WhatsNewImage[];
  location?: string;
  venue?: {
    name: string;
    address: string;
    floor: string;
    room: string;
  };
  body?: string[];
  gallery?: WhatsNewImage[];
}

export interface WhatsNewImage {
  image: string;
  alt: string;
}

export interface WhatsNewPageContent {
  eyebrow: string;
  title: string;
  description: string;
}

export interface WhatsNewContent {
  page: WhatsNewPageContent;
  items: WhatsNewItem[];
}
