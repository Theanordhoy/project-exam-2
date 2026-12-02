import { BASE_URL } from "@/app/lib/config";
import type {
  Venue,
  VenuesResponse,
  VenueResponse,
  CreateVenueRequest,
} from "@/app/types/venues";
import { getHeaders } from "@/app/lib/api";

export async function fetchVenues(): Promise<Venue[]> {
  const response = await fetch(`${BASE_URL}/holidaze/venues`);

  if (!response.ok) {
    throw new Error("Failed to fetch venues");
  }

  const result: VenuesResponse = await response.json();
  const venues = result.data;

  return venues;
}

export async function searchVenues(query: string): Promise<Venue[]> {
  const response = await fetch(
    `${BASE_URL}/holidaze/venues/search?q=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error("Failed to search for venue");
  }

  const result: VenuesResponse = await response.json();
  const venues = result.data;

  return venues;
}

export async function fetchVenueById(id: string): Promise<Venue> {
  const response = await fetch(
    `${BASE_URL}/holidaze/venues/${encodeURIComponent(
      id
    )}?_bookings=true&_owner=true`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch venue");
  }

  const result: VenueResponse = await response.json();
  const venue = result.data;

  return venue;
}

export async function createVenue(
  venue: CreateVenueRequest,
  accessToken: string,
  apiKey: string
): Promise<Venue> {
  const response = await fetch(`${BASE_URL}/holidaze/venues`, {
    method: "POST",
    headers: getHeaders(accessToken, apiKey),
    body: JSON.stringify(venue),
  });

  const json = await response.json().catch(() => null);

  if (!response.ok || !json) {
    throw new Error(json?.errors?.[0]?.message ?? "Could not create venue");
  }

  return json.data;
}

export async function deleteVenue(
  id: string,
  accessToken: string,
  apiKey: string
): Promise<void> {
  const response = await fetch(
    `${BASE_URL}/holidaze/venues/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      headers: getHeaders(accessToken, apiKey),
    }
  );

  if (!response.ok) {
    const json = await response.json().catch(() => null);
    throw new Error(json?.errors?.[0]?.message ?? "Could not delete venue");
  }
}

export async function updateVenue(
  id: string,
  venue: CreateVenueRequest,
  accessToken: string,
  apiKey: string
): Promise<Venue> {
  const response = await fetch(
    `${BASE_URL}/holidaze/venues/${encodeURIComponent(id)}`,
    {
      method: "PUT",
      headers: getHeaders(accessToken, apiKey),
      body: JSON.stringify(venue),
    }
  );

  const json = await response.json().catch(() => null);

  if (!response.ok || !json) {
    throw new Error(json?.errors?.[0]?.message ?? "Could not update venue");
  }

  return json.data;
}
