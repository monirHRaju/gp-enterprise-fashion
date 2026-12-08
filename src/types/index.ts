export interface ImageObject {
  url: string;
  publicId: string;
}

export interface IProduct {
  _id: string;
  title: string;
  images: ImageObject[];
  category: string | ICategory;
  isNewArrival: boolean;
  createdAt: string;
}

export interface ICategory {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  coverImages: ImageObject[];
}

export interface ISliderImage {
  _id: string;
  imageUrl: string;
  publicId: string;
  order: number;
}

export type PageType = "about" | "quality" | "buyers" | "home-features";

export interface IPageContent {
  _id: string;
  page: PageType;
  title: string;
  body: string;
  images: ImageObject[];
}

export interface IContactInfo {
  _id: string;
  phone: string;
  email: string;
  address: string;
  facebook: string;
  linkedin: string;
  whatsapp: string;
}

export interface IBuyer {
  _id: string;
  name: string;
  country: string;
  logo: ImageObject;
  order: number;
}