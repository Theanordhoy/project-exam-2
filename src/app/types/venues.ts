import type { Booking } from "@/app/types/bookings";

export interface Venue {
  id: string;
  name: string;
  description: string;
  media: {
    url: string;
    alt: string;
  }[];
  price: number;
  maxGuests: number;
  rating: number;
  created: string;
  updated: string;
  meta: {
    wifi: boolean;
    parking: boolean;
    breakfast: boolean;
    pets: boolean;
  };
  location: {
    address: string | null;
    city: string | null;
    zip: string | null;
    country: string | null;
    continent: string | null;
    lat: number | null;
    lng: number | null;
  };
  bookings?: Booking[];
  owner?: {
    name: string;
  };
}

export interface VenuesResponse {
  data: Venue[];
}

export interface VenueResponse {
  data: Venue;
}

export interface CreateVenueRequest {
  name: string;
  description: string;
  media?: {
    url: string;
    alt: string;
  }[];
  price: number;
  maxGuests: number;
  meta?: {
    wifi: boolean;
    parking: boolean;
    breakfast: boolean;
    pets: boolean;
  };
  location?: {
    city: string;
    country: string;
  };
}
