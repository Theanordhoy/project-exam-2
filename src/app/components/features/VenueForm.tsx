"use client";

import { useState } from "react";
import { creatingVenue } from "@/app/actions/venues";

export function VenueForm() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(1);
  const [maxGuests, setMaxGuests] = useState(1);
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [wifi, setWifi] = useState(false);
  const [parking, setParking] = useState(false);
  const [breakfast, setBreakfast] = useState(false);
  const [pets, setPets] = useState(false);
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isLoading) return;

    setFormError("");
    setIsLoading(true);

    const media = imageUrl ? [{ url: imageUrl, alt: imageAlt || name }] : [];

    const result = await creatingVenue({
      name,
      description,
      price,
      maxGuests,
      media,
      meta: { wifi, parking, breakfast, pets },
      location: { city, country },
    });

    if (result?.error) {
      setFormError(result.error);
    }
    setIsLoading(false);
  }
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <div>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="price">Price</label>
          <input
            type="number"
            id="price"
            min={1}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            required
          />
        </div>
        <div>
          <label htmlFor="maxGuests">Max guests</label>
          <input
            type="number"
            id="maxGuests"
            min={1}
            value={maxGuests}
            onChange={(e) => setMaxGuests(Number(e.target.value))}
            required
          />
        </div>
        <fieldset>
          <legend>Image</legend>
          <div>
            <label htmlFor="imageUrl">Image url</label>
            <input
              type="url"
              id="imageUrl"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="imageAlt">Image alt text</label>
            <input
              type="text"
              id="imageAlt"
              value={imageAlt}
              onChange={(e) => setImageAlt(e.target.value)}
            />
          </div>
        </fieldset>
        <fieldset>
          <legend>Location</legend>
          <div>
            <label htmlFor="city">City</label>
            <input
              type="text"
              id="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="country">Country</label>
            <input
              type="text"
              id="country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            />
          </div>
        </fieldset>
        <fieldset>
          <legend>Facilities</legend>
          <div>
            <input
              type="checkbox"
              id="wifi"
              checked={wifi}
              onChange={(e) => setWifi(e.target.checked)}
            />
            <label htmlFor="wifi">Wifi</label>
          </div>
          <div>
            <input
              type="checkbox"
              id="parking"
              checked={parking}
              onChange={(e) => setParking(e.target.checked)}
            />
            <label htmlFor="parking">Parking</label>
          </div>
          <div>
            <input
              type="checkbox"
              id="breakfast"
              checked={breakfast}
              onChange={(e) => setBreakfast(e.target.checked)}
            />
            <label htmlFor="breakfast">Breakfast</label>
          </div>
          <div>
            <input
              type="checkbox"
              id="pets"
              checked={pets}
              onChange={(e) => setPets(e.target.checked)}
            />
            <label htmlFor="pets">Pets</label>
          </div>
        </fieldset>
        {formError && (
          <p
            role="alert"
            className="rounded-md px-3 py-2 text-sm text-error-text bg-error-bg border border:error-text"
          >
            {formError}
          </p>
        )}
        <button
          type="submit"
          disabled={isLoading}
          aria-busy={isLoading}
          className="cursor-pointer bg-primary text-white text-lg font-semibold p-2 rounded-lg shadow-md hover:bg-primary-hover"
        >
          {isLoading ? "Creating venue" : "Create venue"}
        </button>
      </div>
    </form>
  );
}
