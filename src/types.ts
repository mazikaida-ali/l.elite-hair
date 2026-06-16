/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  name: string;
  category: 'extensions' | 'correction' | 'care' | 'special';
  description: string;
  durationMin: number; // in minutes
  priceMin: number;
  priceMax?: number;
  unit: string; // e.g., "за 100 капсул", "за работу", "под ключ"
  premiumFeatures: string[];
}

export interface Master {
  id: string;
  name: string;
  avatar: string;
  role: string;
  experienceYears: number;
  rating: number;
  reviewsCount: number;
  specialties: string[];
  bio: string;
  popularFor: string;
  schedule: string[]; // Days of week available, e.g., ["пн", "вт", "чт", "пт"]
  timeSlots: string[]; // e.g. ["10:00", "12:30", "15:00", "17:30", "20:00"]
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  masterId: string;
  masterName: string;
  beforeImage: string;
  afterImage: string;
  hairType: string; // e.g. "Славянский люкс"
  lengthCm: number;
  strandsCount: number;
  price: number;
  durationHours: number;
}

export interface Booking {
  id: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  serviceId: string;
  serviceName: string;
  masterId: string;
  masterName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  hairLengthRequested?: number;
  strandsRequested?: number;
  hairCategoryRequested?: string;
  calculatedPrice: number;
  additionalInfo?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  clientName: string;
  rating: number;
  date: string;
  text: string;
  serviceName: string;
  masterName: string;
}
