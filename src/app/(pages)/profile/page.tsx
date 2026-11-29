import { getProfile, getAccessToken } from "@/app/lib/session";
import { redirect } from "next/navigation";
import { fetchProfile } from "@/app/lib/profiles";
import { BookingCard } from "@/app/components/features/BookingCard";
import { UpdateAvatar } from "@/app/components/features/UpdateAvatar";

export default async function Profile() {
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
          className="absolute -bottom-10 sm:-bottom-14 left-5 rounded-full w-20 h-20 sm:w-30 sm:h-30 object-cover"
        />
      </div>
      <div className="flex justify-between mt-15 sm:mt-20 mx-5">
        <h1 className="text-2xl font-semibold text-primary">{profile.name}</h1>
        <UpdateAvatar />
      </div>
      {!profile.venueManager && (
        <section>
          <h2>Upcoming bookings</h2>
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
    </div>
  );
}
