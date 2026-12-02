"use client";

import type { Venue } from "@/app/types/venues";
import { useState } from "react";
import { deletingVenue } from "@/app/actions/venues";

type DeleteVenueProps = {
  venue: Venue;
};

export function DeleteVenueButton({ venue }: DeleteVenueProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState("");

  async function handleDelete() {
    if (isLoading) return;

    setFormError("");

    if (!window.confirm(`Are you sure you want to delete ${venue.name}?`)) {
      return;
    }
    setIsLoading(true);
    const result = await deletingVenue(venue.id);

    if (result?.error) {
      setFormError(result.error);
    }
    setIsLoading(false);
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleDelete}
        disabled={isLoading}
        aria-busy={isLoading}
        className="bg-error-bg border border-error-text rounded-lg px-4 hover:bg-error-text hover:text-white cursor-pointer"
      >
        {isLoading ? "Deleting" : "Delete"}{" "}
        <span className="sr-only">{venue.name}</span>
      </button>
      {formError && (
        <p
          role="alert"
          className="rounded-md px-3 py-2 text-sm text-error-text bg-error-bg border border-error-text"
        >
          {formError}
        </p>
      )}
    </div>
  );
}
