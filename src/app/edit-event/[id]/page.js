
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSession } from "@/lib/auth-client";

export default function EditEvent() {
  const { id } = useParams();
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

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  // Fetch Existing Event
  useEffect(() => {
    if (isPending || !id) return;

    if (!session) {
      router.push("/login");
      return;
    }

    const fetchEvent = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/events/${id}`,
          {
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setIsError(true);
          setMessage(data.message || "Event not found.");
          return;
        }

        setFormData({
          title: data.title || "",
          eventType: data.eventType || "",
          thumbnailUrl: data.thumbnailUrl || "",
          eventDate: data.eventDate || "",
          location: data.location || "",
          description: data.description || "",
        });
      } catch (error) {
        setIsError(true);
        setMessage("Failed to load event.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id, session, isPending, router]);

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Update Event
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
      const imageUrl = new URL(formData.thumbnailUrl);

      if (imageUrl.protocol !== "http:" && imageUrl.protocol !== "https:") {
        throw new Error("Invalid URL");
      }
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

    setUpdating(true);
    setMessage("");
    setIsError(false);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/events/${id}`,
        {
          method: "PATCH",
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
        setMessage(data.message || "Failed to update event.");
        return;
      }

      setMessage("Event updated successfully!");

      setTimeout(() => {
        router.push("/manage-events");
        router.refresh();
      }, 1000);

    } catch (error) {
      setIsError(true);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Page Header */}
      <section className="bg-green-50 px-6 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-semibold text-green-700">
            EVENT MANAGEMENT
          </p>

          <h1 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Edit Event
          </h1>

          <p className="mt-4 text-gray-600">
            Update your event information.
          </p>
        </div>
      </section>

      {/* Edit Form */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-3xl">

          <div className="rounded-2xl border bg-white p-6 shadow-sm md:p-10">

            {loading || isPending ? (
              <div className="py-12 text-center text-gray-600">
                Loading event information...
              </div>
            ) : message && isError && !formData.title ? (
              <div className="text-center">
                <p className="text-red-600">{message}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Event Title */}
                <div>
                  <label className="mb-2 block font-semibold text-gray-700">
                    Event Title
                  </label>

                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700"
                  />
                </div>

                {/* Event Type */}
                <div>
                  <label className="mb-2 block font-semibold text-gray-700">
                    Event Type
                  </label>

                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-700"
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
                  <label className="mb-2 block font-semibold text-gray-700">
                    Thumbnail Image URL
                  </label>

                  <input
                    type="url"
                    name="thumbnailUrl"
                    value={formData.thumbnailUrl}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700"
                  />
                </div>

                {/* Event Date */}
                <div>
                  <label className="mb-2 block font-semibold text-gray-700">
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
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700"
                  />
                </div>

                {/* Location */}
                <div>
                  <label className="mb-2 block font-semibold text-gray-700">
                    Event Location
                  </label>

                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="mb-2 block font-semibold text-gray-700">
                    Event Description
                  </label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="5"
                    required
                    className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700"
                  />
                </div>

                {/* Message */}
                {message && (
                  <p
                    className={`text-sm font-medium ${
                      isError ? "text-red-600" : "text-green-700"
                    }`}
                  >
                    {message}
                  </p>
                )}

                {/* Update Button */}
                <button
                  type="submit"
                  disabled={updating}
                  className="w-full rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800 disabled:opacity-60"
                >
                  {updating ? "Updating Event..." : "Update Event"}
                </button>

              </form>
            )}

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
