import { getProfile, getAccessToken } from "@/app/lib/session";
import { redirect } from "next/navigation";
import { fetchProfile } from "@/app/lib/profiles";
import { BookingCard } from "@/app/components/features/BookingCard";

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
      <h1>{profile.name}</h1>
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
