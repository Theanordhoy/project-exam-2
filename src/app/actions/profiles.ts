"use server";

import { updateAvatar } from "@/app/lib/profiles";
import { getProfile, getAccessToken } from "@/app/lib/session";
import type { Profile } from "@/app/types/profiles";
import { revalidatePath } from "next/cache";

export async function updatingAvatar(avatar: Profile["avatar"]) {
  const profile = await getProfile();
  const accessToken = await getAccessToken();
  const apiKey = process.env.API_KEY;

  if (!profile) {
    return { error: "Log in to update avatar" };
  }

  if (!accessToken || !apiKey) {
    return { error: "Something went wrong, try to log in again" };
  }

  try {
    await updateAvatar(profile.name, avatar, accessToken, apiKey);
    revalidatePath(`/profile`);
    return { success: true };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Failed to update avatar",
    };
  }
}
