import type { Venue } from "@/app/types/venues";

export interface Booking {
  id: string;
  dateFrom: string;
  dateTo: string;
  guests: number;
  created: string;
  updated: string;
  venue?: Venue;
  customer?: {
    name: string;
    email: string;
  };
}

export interface BookingRequest {
  dateFrom: string;
  dateTo: string;
  guests: number;
  venueId: string;
}
