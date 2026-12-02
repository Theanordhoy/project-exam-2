"use server";

import { createVenue, deleteVenue, updateVenue } from "@/app/lib/venues";
import type { CreateVenueRequest } from "@/app/types/venues";
import { getProfile, getAccessToken } from "@/app/lib/session";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function creatingVenue(venue: CreateVenueRequest) {
  const profile = await getProfile();
  const accessToken = await getAccessToken();
  const apiKey = process.env.API_KEY;

  if (!profile) {
    return { error: "Log in as a Venue Manager to create venue" };
  }
  if (!profile.venueManager) {
    return { error: "Create a Venue Manager account to create a venue" };
  }
  if (!accessToken || !apiKey) {
    return { error: "Something went wrong, try to log in again" };
  }

  let venueId = "";

  try {
    const result = await createVenue(venue, accessToken, apiKey);
    venueId = result.id;
    revalidatePath("/");
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Failed to create venue",
    };
  }
  redirect(`/venues/${venueId}`);
}

export async function deletingVenue(id: string) {
  const profile = await getProfile();
  const accessToken = await getAccessToken();
  const apiKey = process.env.API_KEY;

  if (!profile) {
    return { error: "Log in as a Venue Manager to delete venue" };
  }
  if (!profile.venueManager) {
    return { error: "Create a Venue Manager account to delete venue" };
  }
  if (!accessToken || !apiKey) {
    return { error: "Something went wrong, try to log in again" };
  }

  try {
    await deleteVenue(id, accessToken, apiKey);
    revalidatePath("/");
    revalidatePath("/profile");
    return { success: true };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Failed to delete venue",
    };
  }
}

export async function updatingVenue(id: string, venue: CreateVenueRequest) {
  const profile = await getProfile();
  const accessToken = await getAccessToken();
  const apiKey = process.env.API_KEY;

  if (!profile) {
    return { error: "Log in as a Venue Manager to update venue" };
  }
  if (!profile.venueManager) {
    return { error: "Create a Venue Manager account to update a venue" };
  }
  if (!accessToken || !apiKey) {
    return { error: "Something went wrong, try to log in again" };
  }

  try {
    await updateVenue(id, venue, accessToken, apiKey);
    revalidatePath("/");
    revalidatePath("/profile");
    revalidatePath(`/venues/${id}`);
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Failed to update venue",
    };
  }
  redirect(`/venues/${id}`);
}
