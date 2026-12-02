import { BASE_URL } from "@/app/lib/config";
import { getHeaders } from "@/app/lib/api";
import type { Profile, ProfileResponse } from "@/app/types/profiles";
import type { Venue, VenuesResponse } from "@/app/types/venues";

export async function fetchProfile(
  name: string,
  accessToken: string,
  apiKey: string
): Promise<Profile> {
  const response = await fetch(
    `${BASE_URL}/holidaze/profiles/${encodeURIComponent(
      name
    )}?_bookings=true&_venues=true`,
    {
      headers: getHeaders(accessToken, apiKey),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch profile");
  }

  const result: ProfileResponse = await response.json();
  const profile = result.data;
  return profile;
}

export async function updateAvatar(
  name: string,
  avatar: Profile["avatar"],
  accessToken: string,
  apiKey: string
): Promise<Profile> {
  const response = await fetch(
    `${BASE_URL}/holidaze/profiles/${encodeURIComponent(name)}`,
    {
      method: "PUT",
      headers: getHeaders(accessToken, apiKey),
      body: JSON.stringify({ avatar: avatar }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update avatar");
  }

  const result: ProfileResponse = await response.json();
  const profile = result.data;
  return profile;
}

export async function fetchVenuesByProfile(
  name: string,
  accessToken: string,
  apiKey: string
): Promise<Venue[]> {
  const response = await fetch(
    `${BASE_URL}/holidaze/profiles/${encodeURIComponent(
      name
    )}/venues?_bookings=true`,
    {
      headers: getHeaders(accessToken, apiKey),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch venues by profile");
  }

  const result: VenuesResponse = await response.json();
  const venues = result.data;
  return venues;
}
