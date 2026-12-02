import { redirect } from "next/navigation";
import { getProfile } from "@/app/lib/session";
import { fetchVenueById } from "@/app/lib/venues";
import { VenueForm } from "@/app/components/features/VenueForm";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditPage({ params }: Props) {
  const { id } = await params;
  const profile = await getProfile();

  if (!profile) {
    redirect("/login");
  }

  if (!profile.venueManager) {
    redirect("/");
  }

  const venue = await fetchVenueById(id);

  if (venue.owner?.name !== profile.name) {
    redirect("/");
  }
  return (
    <div className="my-10 px-4">
      <div className="max-w-xl mx-auto rounded-lg shadow-md bg-white py-10 sm:px-10 px-4">
        <h1 className="text-3xl mb-4 text-center font-semibold text-primary">
          Edit venue
        </h1>
        <VenueForm venue={venue} />
      </div>
    </div>
  );
}
