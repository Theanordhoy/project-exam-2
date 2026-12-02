import { getProfile, getAccessToken } from "@/app/lib/session";
import { redirect } from "next/navigation";
import { fetchProfile } from "@/app/lib/profiles";
import { BookingCard } from "@/app/components/features/BookingCard";
import { UpdateAvatar } from "@/app/components/features/UpdateAvatar";
import Link from "next/link";
import { ManagedVenue } from "@/app/components/features/ManagedVenue";
import { fetchVenuesByProfile } from "@/app/lib/profiles";

export default async function ProfilePage() {
  const profile = await getProfile();
  const accessToken = await getAccessToken();
  const apiKey = process.env.API_KEY;

  if (!profile) {
    redirect("/login");
  }

  if (!accessToken || !apiKey) {
    redirect("/login");
  }

  const apiProfile = await fetchProfile(profile.name, accessToken, apiKey);

  const allBookings = apiProfile.bookings ?? [];
  const upcomingBookings = allBookings
    .filter((booking) => new Date(booking.dateTo) >= new Date())
    .sort(
      (a, b) => new Date(a.dateFrom).getTime() - new Date(b.dateFrom).getTime()
    );

  const allVenues = profile.venueManager
    ? await fetchVenuesByProfile(profile.name, accessToken, apiKey)
    : [];

  return (
    <div>
      <div className="relative">
        <img
          src={apiProfile.banner.url}
          alt={apiProfile.banner.alt || profile.name}
          className="rounded-lg w-full h-66.75 object-cover"
        />
        <img
          src={apiProfile.avatar.url}
          alt={apiProfile.avatar.alt || profile.name}
          className="absolute -bottom-10 sm:-bottom-14 lg:-bottom-18 left-5 lg:left-20 rounded-full w-20 h-20 sm:w-30 sm:h-30 lg:h-40 lg:w-40 object-cover border-2 border-primary"
        />
      </div>
      <div className="flex justify-between mt-15 sm:mt-20 lg:mt-25 mx-auto px-5 max-w-4xl border-b border-border pb-2">
        <h1 className="text-2xl font-semibold text-primary">{profile.name}</h1>
        <UpdateAvatar />
      </div>
      {!profile.venueManager && (
        <section className="max-w-3xl mx-auto rounded-lg p-4 my-6">
          <h2 className="font-semibold text-lg mb-2">Upcoming bookings</h2>
          <div className="flex flex-col gap-2">
            {upcomingBookings.length === 0 ? (
              <p>No upcoming bookings</p>
            ) : (
              upcomingBookings.map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))
            )}
          </div>
        </section>
      )}
      {profile.venueManager && (
        <section className="max-w-3xl mx-auto rounded-lg p-4 my-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-lg">My venues</h2>
            <Link
              href="/venues/create"
              className="bg-primary text-white rounded-lg py-1.5 px-3 cursor-pointer shadow-md hover:bg-primary-hover"
            >
              Create venue
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            {allVenues.length === 0 ? (
              <p>No venues created yet.</p>
            ) : (
              allVenues.map((venue) => (
                <ManagedVenue key={venue.id} venue={venue} />
              ))
            )}
          </div>
        </section>
      )}
    </div>
  );
}
