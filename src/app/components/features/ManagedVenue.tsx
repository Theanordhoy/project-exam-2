import Link from "next/link";
import type { Venue } from "@/app/types/venues";
import { ImageOff } from "lucide-react";
import { DeleteVenueButton } from "@/app/components/features/DeleteVenueButton";

type ManagedVenueProps = {
  venue: Venue;
};

export function ManagedVenue({ venue }: ManagedVenueProps) {
  const src = venue.media[0]?.url;

  const allBookings = venue.bookings ?? [];
  const upcomingBookings = allBookings
    .filter((booking) => new Date(booking.dateTo) >= new Date())
    .sort(
      (a, b) => new Date(a.dateFrom).getTime() - new Date(b.dateFrom).getTime()
    );

  return (
    <article className="border border-border rounded-lg shadow-md bg-white p-4">
      <div className="flex items-center justify-between gap-2">
        <Link href={`/venues/${venue.id}`} className="flex gap-2 min-w-0">
          {src ? (
            <img
              src={src}
              alt=""
              className="rounded-lg h-13.25 w-20 sm:h-16.75 sm:w-25 object-cover shrink-0"
            />
          ) : (
            <div className="flex justify-center items-center h-13.25 w-20 sm:h-16.75 sm:w-25  bg-sage rounded-lg shrink-0">
              <ImageOff aria-hidden="true" size={24} className="text-primary" />
            </div>
          )}
          <h3 className="min-w-0 wrap-break-word font-semibold">
            {venue.name}
          </h3>
        </Link>
        <div className="flex flex-col gap-2 shrink-0">
          <Link
            href={`/venues/${venue.id}/edit`}
            className="bg-sage border border-primary rounded-lg shadow text-center hover:bg-primary-hover hover:text-white px-4 cursor-pointer"
          >
            Edit <span className="sr-only">{venue.name}</span>
          </Link>
          <DeleteVenueButton venue={venue} />
        </div>
      </div>
      <div className="border-t border-border mt-4">
        <h4 className="font-semibold my-2">Upcoming bookings</h4>
        {upcomingBookings.length === 0 ? (
          <p>No upcoming bookings.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {upcomingBookings.map((booking) => (
              <li
                key={booking.id}
                className="bg-sage py-2 rounded-lg md:flex md:justify-between px-6"
              >
                <div>
                  <p className="font-semibold">
                    {new Date(booking.dateFrom).toLocaleDateString()} -{" "}
                    {new Date(booking.dateTo).toLocaleDateString()}
                  </p>
                  <p>{booking.guests} guests</p>
                </div>
                <div>
                  <p>
                    <span className="font-semibold">Booked by:</span>{" "}
                    {booking.customer?.name}
                  </p>
                  <p className="wrap-break-word">
                    <span className="font-semibold">Email:</span>{" "}
                    {booking.customer?.email}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
