"use client";

import { useState } from "react";
import { updatingAvatar } from "@/app/actions/profiles";

export function UpdateAvatar() {
  const [isOpen, setIsOpen] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState("");
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isLoading) return;

    setFormError("");
    setSuccessMessage("");

    setIsLoading(true);
    const result = await updatingAvatar({
      url: avatarUrl,
      alt: "Profile avatar",
    });

    if (result?.error) {
      setFormError(result.error);
    } else {
      setSuccessMessage("Avatar is updated");
      setIsOpen(false);
      setAvatarUrl("");
    }
    setIsLoading(false);
  }

  function handleToggle() {
    setIsOpen(!isOpen);
    setFormError("");
    setSuccessMessage("");
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        className="border border-primary bg-white rounded-lg py-1 px-3 self-end cursor-pointer shadow-md hover:bg-sage"
      >
        {isOpen ? "Cancel" : "Edit avatar"}
      </button>
      <form
        onSubmit={handleSubmit}
        className={`gap-2 ${isOpen ? "flex" : "hidden"}`}
      >
        <div className="flex flex-col">
          <label htmlFor="avatar" className="sr-only">
            Enter avatar url
          </label>
          <input
            type="url"
            id="avatar"
            placeholder="Enter avatar url"
            value={avatarUrl}
            onChange={(e) => setAvatarUrl(e.target.value)}
            required
            className="border bg-white border-primary rounded-lg p-2 focus:outline-primary shadow-md"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          aria-busy={isLoading}
          className="cursor-pointer bg-primary text-white  font-semibold p-2 rounded-lg shadow-md hover:bg-primary-hover"
        >
          {isLoading ? "Updating avatar" : "Update avatar"}
        </button>
      </form>
      <div>
        {formError && (
          <p
            role="alert"
            className="rounded-md px-3 py-2 text-sm text-error-text bg-error-bg border border:error-text"
          >
            {formError}
          </p>
        )}
        {successMessage && (
          <p
            role="status"
            className="rounded-md px-3 py-2 text-sm text-success-text bg-success-bg border border:success-text"
          >
            {successMessage}
          </p>
        )}
      </div>
    </div>
  );
}
