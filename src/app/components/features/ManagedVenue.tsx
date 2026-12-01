import Link from "next/link";
import type { Venue } from "@/app/types/venues";
import { ImageOff } from "lucide-react";

type ManagedVenueProps = {
  venue: Venue;
};

export function ManagedVenue({ venue }: ManagedVenueProps) {
  const src = venue.media[0]?.url;

  return (
    <article className="flex items-center justify-between border border-border rounded-lg shadow-md bg-white gap-2 p-4">
      <Link href={`/venues/${venue.id}`} className="flex gap-2 min-w-0">
        {src ? (
          <img
            src={src}
            alt=""
            className="rounded-lg h-13.25 w-20 sm:h-16.75 sm:w-25 object-cover shrink-0"
          />
        ) : (
          <div className="flex justify-center items-center h-13.25 w-20 sm:h-16.75 sm:w-25  bg-sage rounded-lg shrink-0">
            <ImageOff aria-hidden="true" size={24} className="text-primary" />
          </div>
        )}
        <h3 className="min-w-0 wrap-break-word">{venue.name}</h3>
      </Link>
      <div className="flex flex-col gap-2 shrink-0">
        <Link
          href={`/venues/${venue.id}/edit`}
          className="bg-sage border border-primary rounded-lg shadow text-center hover:bg-primary-hover hover:text-white px-4 cursor-pointer"
        >
          Edit <span className="sr-only">{venue.name}</span>
        </Link>
        <button
          type="button"
          className="bg-error-bg border border-error-text rounded-lg px-4 hover:bg-error-text hover:text-white cursor-pointer"
        >
          Delete <span className="sr-only">{venue.name}</span>
        </button>
      </div>
    </article>
  );
}
