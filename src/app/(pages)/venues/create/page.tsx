import { getProfile } from "@/app/lib/session";
import { redirect } from "next/navigation";
import { VenueForm } from "@/app/components/features/VenueForm";

export default async function CreateVenuePage() {
  const profile = await getProfile();

  if (!profile) {
    redirect("/login");
  }

  if (!profile.venueManager) {
    redirect("/");
  }

  return (
    <div className="my-10 px-4">
      <div className="max-w-xl mx-auto rounded-lg shadow-md bg-white py-10 sm:px-10 px-4">
        <h1 className="text-3xl mb-4 text-center font-semibold text-primary">
          Create venue
        </h1>
        <VenueForm />
      </div>
    </div>
  );
}
