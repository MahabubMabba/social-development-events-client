
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSession } from "@/lib/auth-client";

export default function CreateEvent() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [formData, setFormData] = useState({
    title: "",
    eventType: "",
    thumbnailUrl: "",
    eventDate: "",
    location: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Title Validation
    if (!formData.title.trim()) {
      setIsError(true);
      setMessage("Please enter event title.");
      return;
    }

    // Event Type Validation
    if (!formData.eventType) {
      setIsError(true);
      setMessage("Please select event type.");
      return;
    }

    // Thumbnail URL Validation
    try {
      new URL(formData.thumbnailUrl);
    } catch (error) {
      setIsError(true);
      setMessage("Please enter a valid image URL.");
      return;
    }

    // Event Date Validation
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(
      formData.eventDate + "T00:00:00"
    );

    if (!formData.eventDate || selectedDate <= today) {
      setIsError(true);
      setMessage("Please select a future event date.");
      return;
    }

    // Location Validation
    if (!formData.location.trim()) {
      setIsError(true);
      setMessage("Please enter event location.");
      return;
    }

    // Description Validation
    if (!formData.description.trim()) {
      setIsError(true);
      setMessage("Please enter event description.");
      return;
    }

    if (!session) {
      router.push("/login");
      return;
    }

    setLoading(true);
    setMessage("");
    setIsError(false);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/events`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setIsError(true);
        setMessage(data.message || "Failed to create event.");
        return;
      }

      setMessage("Event created successfully!");

      setTimeout(() => {
        router.push("/upcoming-events");
        router.refresh();
      }, 1000);

    } catch (error) {
      setIsError(true);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
        <p className="text-gray-600 dark:text-gray-300">Loading...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar />

      {/* Create Event Section */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-3xl">

          <div className="mb-10 text-center">
            <p className="font-semibold text-green-700 dark:text-green-400">
              MAKE AN IMPACT
            </p>

            <h1 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
              Create an Event
            </h1>

            <p className="mt-4 text-gray-600 dark:text-gray-400">
              Organize a meaningful event and bring your community together.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 md:p-10">

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Event Title */}
              <div>
                <label className="mb-2 block font-semibold text-gray-700 dark:text-gray-200">
                  Event Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter event title"
                  required
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-green-700 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500"
                />
              </div>

              {/* Event Type */}
              <div>
                <label className="mb-2 block font-semibold text-gray-700 dark:text-gray-200">
                  Event Type
                </label>

                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-green-700 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                >
                  <option value="">Select Event Type</option>
                  <option value="Environment">Environment</option>
                  <option value="Education">Education</option>
                  <option value="Social Service">Social Service</option>
                  <option value="Community">Community</option>
                  <option value="Health">Health</option>
                </select>
              </div>

              {/* Thumbnail URL */}
              <div>
                <label className="mb-2 block font-semibold text-gray-700 dark:text-gray-200">
                  Thumbnail Image URL
                </label>

                <input
                  type="url"
                  name="thumbnailUrl"
                  value={formData.thumbnailUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  required
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-green-700 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500"
                />
              </div>

              {/* Event Date */}
              <div>
                <label className="mb-2 block font-semibold text-gray-700 dark:text-gray-200">
                  Event Date
                </label>

                <input
                  type="date"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
                    .toISOString()
                    .split("T")[0]}
                  required
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-green-700 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                />
              </div>

              {/* Location */}
              <div>
                <label className="mb-2 block font-semibold text-gray-700 dark:text-gray-200">
                  Event Location
                </label>

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Enter event location"
                  required
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-green-700 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500"
                />
              </div>

              {/* Description */}
              <div>
                <label className="mb-2 block font-semibold text-gray-700 dark:text-gray-200">
                  Event Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your event..."
                  rows="5"
                  required
                  className="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-green-700 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500"
                />
              </div>

              {/* Message */}
              {message && (
                <p
                  className={`text-sm font-medium ${
                    isError
                      ? "text-red-600 dark:text-red-400"
                      : "text-green-700 dark:text-green-400"
                  }`}
                >
                  {message}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating Event..." : "Create Event"}
              </button>

            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
