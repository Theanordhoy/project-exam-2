"use client";

import { useState } from "react";
import { creatingVenue, updatingVenue } from "@/app/actions/venues";
import type { Venue } from "@/app/types/venues";

type UpdateVenueProp = {
  venue?: Venue;
};

export function VenueForm({ venue }: UpdateVenueProp) {
  const [name, setName] = useState(venue?.name ?? "");
  const [description, setDescription] = useState(venue?.description ?? "");
  const [price, setPrice] = useState(venue?.price ?? 1);
  const [maxGuests, setMaxGuests] = useState(venue?.maxGuests ?? 1);
  const [imageUrl, setImageUrl] = useState(venue?.media[0]?.url ?? "");
  const [imageAlt, setImageAlt] = useState(venue?.media[0]?.alt ?? "");
  const [wifi, setWifi] = useState(venue?.meta.wifi ?? false);
  const [parking, setParking] = useState(venue?.meta.parking ?? false);
  const [breakfast, setBreakfast] = useState(venue?.meta.breakfast ?? false);
  const [pets, setPets] = useState(venue?.meta.pets ?? false);
  const [city, setCity] = useState(venue?.location.city ?? "");
  const [country, setCountry] = useState(venue?.location.country ?? "");
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isLoading) return;

    setFormError("");
    setIsLoading(true);

    const media = imageUrl ? [{ url: imageUrl, alt: imageAlt || name }] : [];

    const venueData = {
      name,
      description,
      price,
      maxGuests,
      media,
      meta: { wifi, parking, breakfast, pets },
      location: { city, country },
    };

    const result = venue
      ? await updatingVenue(venue.id, venueData)
      : await creatingVenue(venueData);

    if (result?.error) {
      setFormError(result.error);
    }
    setIsLoading(false);
  }

  const buttonText = venue ? "Save changes" : "Create venue";
  const loadingButtonText = venue ? "Saving changes" : "Creating venue";

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col gap-4 w-full">
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="font-semibold">
            Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="rounded-lg w-full bg-white border border-border p-2 focus:border-primary focus:outline-none shadow-md"
            autoComplete="off"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="description" className="font-semibold">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={6}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="rounded-lg w-full bg-white border border-border p-2 focus:border-primary focus:outline-none shadow-md"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="price" className="font-semibold">
            Price NOK/night
          </label>
          <input
            type="number"
            id="price"
            min={1}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            required
            className="rounded-lg w-full bg-white border border-border p-2 focus:border-primary focus:outline-none shadow-md"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="maxGuests" className="font-semibold">
            Max guests
          </label>
          <input
            type="number"
            id="maxGuests"
            min={1}
            value={maxGuests}
            onChange={(e) => setMaxGuests(Number(e.target.value))}
            required
            className="rounded-lg w-full bg-white border border-border p-2 focus:border-primary focus:outline-none shadow-md"
          />
        </div>
        <fieldset className="flex flex-col gap-2">
          <legend className="text-lg font-semibold mb-1">Image</legend>
          <div className="flex flex-col gap-1">
            <label htmlFor="imageUrl" className="font-semibold">
              Image url
            </label>
            <input
              type="url"
              id="imageUrl"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="rounded-lg w-full bg-white border border-border p-2 focus:border-primary focus:outline-none shadow-md"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="imageAlt" className="font-semibold">
              Image alt text
            </label>
            <input
              type="text"
              id="imageAlt"
              value={imageAlt}
              onChange={(e) => setImageAlt(e.target.value)}
              className="rounded-lg w-full bg-white border border-border p-2 focus:border-primary focus:outline-none shadow-md"
            />
          </div>
        </fieldset>
        <fieldset className="flex flex-col gap-2">
          <legend className="text-lg font-semibold mb-1">Location</legend>
          <div className="flex flex-col gap-1">
            <label htmlFor="city" className="font-semibold">
              City
            </label>
            <input
              type="text"
              id="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="rounded-lg w-full bg-white border border-border p-2 focus:border-primary focus:outline-none shadow-md"
              autoComplete="off"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="country" className="font-semibold">
              Country
            </label>
            <input
              type="text"
              id="country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="rounded-lg w-full bg-white border border-border p-2 focus:border-primary focus:outline-none shadow-md"
              autoComplete="off"
            />
          </div>
        </fieldset>
        <fieldset className="flex flex-col gap-2">
          <legend className="text-lg font-semibold mb-1">Facilities</legend>
          <div className="flex gap-2 items-center">
            <input
              type="checkbox"
              id="wifi"
              checked={wifi}
              onChange={(e) => setWifi(e.target.checked)}
              className="focus-visible:outline-primary accent-primary"
            />
            <label htmlFor="wifi">Wifi</label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              type="checkbox"
              id="parking"
              checked={parking}
              onChange={(e) => setParking(e.target.checked)}
              className="focus-visible:outline-primary accent-primary"
            />
            <label htmlFor="parking">Parking</label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              type="checkbox"
              id="breakfast"
              checked={breakfast}
              onChange={(e) => setBreakfast(e.target.checked)}
              className="focus-visible:outline-primary accent-primary"
            />
            <label htmlFor="breakfast">Breakfast</label>
          </div>
          <div className="flex gap-2 items-center">
            <input
              type="checkbox"
              id="pets"
              checked={pets}
              onChange={(e) => setPets(e.target.checked)}
              className="focus-visible:outline-primary accent-primary"
            />
            <label htmlFor="pets">Pets</label>
          </div>
        </fieldset>
        {formError && (
          <p
            role="alert"
            className="rounded-md px-3 py-2 text-sm text-error-text bg-error-bg border border-error-text"
          >
            {formError}
          </p>
        )}
        <button
          type="submit"
          disabled={isLoading}
          aria-busy={isLoading}
          className="cursor-pointer bg-primary text-white text-lg font-semibold p-2 mt-2 rounded-lg shadow-md hover:bg-primary-hover"
        >
          {isLoading ? loadingButtonText : buttonText}
        </button>
      </div>
    </form>
  );
}
