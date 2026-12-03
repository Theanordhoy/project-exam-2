"use client";

import { logout } from "@/app/actions/auth";

export function LogoutButton() {
  return (
    <button
      type="button"
      onClick={() => logout()}
      className="hover:text-accent-hover cursor-pointer"
    >
      Log out
    </button>
  );
}
