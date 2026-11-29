import Link from "next/link";
import type { Booking } from "@/app/types/bookings";
import { ImageOff, MapPin } from "lucide-react";
import { getLocationText } from "@/app/lib/utils";

type BookingCardProps = {
  booking: Booking;
};

export function BookingCard({ booking }: BookingCardProps) {
  const src = booking.venue?.media[0]?.url;
  const alt = booking.venue?.media[0]?.alt;
  const dateFrom = new Date(booking.dateFrom).toLocaleDateString();
  const dateTo = new Date(booking.dateTo).toLocaleDateString();
  const place = booking.venue ? getLocationText(booking.venue.location) : "";

  return (
    <Link
      href={`/venues/${booking.venue?.id}`}
      className="flex items-center border border-border rounded-lg shadow-md bg-white gap-2 p-2"
    >
      <div>
        {src ? (
          <img
            src={src}
            alt={alt || booking.venue?.name}
            className=" rounded-lg h-13.25 w-20 sm:h-16.75 sm:w-25 object-cover"
          />
        ) : (
          <div className="flex justify-center items-center h-13.25 w-20 sm:h-16.75 sm:w-25  bg-sage rounded-t-lg">
            <ImageOff aria-hidden="true" size={24} className="text-primary" />
          </div>
        )}
      </div>
      <div className="flex flex-col">
        <p className="font-semibold">{booking.venue?.name}</p>
        {place && (
          <div className="flex gap-1 items-center min-w-0">
            <MapPin
              aria-hidden="true"
              size={14}
              className="text-accent shrink-0"
            />
            <p className="min-w-0 text-sm">{place}</p>
          </div>
        )}
        <p className="font-semibold text-sm mt-2">
          {dateFrom} - {dateTo}
        </p>
        <p className="text-xs">{booking.guests} guests</p>
      </div>
    </Link>
  );
}
