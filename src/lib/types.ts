export type CarCategory = "luxury" | "sports" | "supercar" | "classic" | "suv" | "sedan";
export type Transmission = "automatic" | "manual";
export type Fuel = "petrol" | "diesel" | "hybrid" | "electric";
export type Condition = "new" | "used";

export interface Spec { label: string; value: string }

export interface Car {
  id: string;
  slug: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  category: CarCategory;
  mileage: number;
  transmission: Transmission;
  fuel: Fuel;
  condition: Condition;
  engine: string;
  exteriorColor: string;
  interiorColor: string;
  description: string;
  specs: Spec[];
  features: string[];
  images: string[];
  featured: boolean;
  available: boolean;
  forSale: boolean;
  forRent: boolean;
  rentDaily: number;
  rentWeekly: number;
  rentMonthly: number;
  location: string;
  popularity: number;
  createdAt: string;
}

export type PartCategory =
  | "engine" | "brakes" | "suspension" | "tires" | "battery"
  | "filters" | "accessories" | "exterior" | "interior";

export interface Part {
  id: string;
  slug: string;
  name: string;
  brand: string;
  partNumber: string;
  price: number;
  category: PartCategory;
  compatibility: string[];
  stock: number;
  description: string;
  image: string;
  popularity: number;
  createdAt: string;
}

export type InquiryType = "car" | "rental" | "sell" | "part" | "contact" | "order";
export type InquiryStatus = "new" | "contacted" | "in_progress" | "completed" | "cancelled";

export interface Inquiry {
  id: string;
  type: InquiryType;
  name: string;
  phone: string;
  subject: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
  /** Free-form structured details (dates, vehicle, order lines ...). */
  payload: Record<string, string>;
}

export interface Settings {
  siteName: string;
  whatsappNumber: string;
  phone: string;
  email: string;
  address: string;
  currency: string;
}

export interface CartLine { partId: string; qty: number }
