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
    <div>
      <h1>Edit venue</h1>
      <VenueForm venue={venue} />
    </div>
  );
}
