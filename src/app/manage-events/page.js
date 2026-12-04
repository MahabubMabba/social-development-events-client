
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function ManageEvents() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  // Fetch My Events
  useEffect(() => {
    if (isPending) return;

    if (!session) {
      router.push("/login");
      return;
    }

    const fetchMyEvents = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/myEvents`,
          {
            credentials: "include",
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setIsError(true);
          setMessage(data.message || "Failed to fetch events.");
          return;
        }

        setEvents(data);
      } catch (error) {
        setIsError(true);
        setMessage("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMyEvents();
  }, [session, isPending, router]);

  // Delete Event
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmDelete) return;

    setDeletingId(id);
    setMessage("");
    setIsError(false);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/events/${id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setIsError(true);
        setMessage(data.message || "Failed to delete event.");
        return;
      }

      setEvents((previousEvents) =>
        previousEvents.filter((event) => event._id !== id)
      );

      setMessage("Event deleted successfully!");
    } catch (error) {
      setIsError(true);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar />

      {/* Page Header */}
      <section className="bg-green-50 px-6 py-16 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl text-center">
          <p className="font-semibold text-green-700 dark:text-green-400">
            EVENT MANAGEMENT
          </p>

          <h1 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white md:text-5xl">
            Manage Events
          </h1>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600 dark:text-gray-300">
            Manage the events you have created and keep your
            community activities organized.
          </p>
        </div>
      </section>

      {/* Events Section */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              My Created Events
            </h2>

            <p className="mt-2 text-gray-600 dark:text-gray-400">
              View, edit and manage your events.
            </p>
          </div>

          <Link
            href="/create-event"
            className="rounded-lg bg-green-700 px-5 py-3 text-center font-semibold text-white transition hover:bg-green-800"
          >
            + Create Event
          </Link>
        </div>

        {/* Message */}
        {message && (
          <p
            className={`mb-6 rounded-lg p-3 text-sm font-medium ${
              isError
                ? "bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400"
                : "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400"
            }`}
          >
            {message}
          </p>
        )}

        {/* Loading */}
        {loading || isPending ? (
          <div className="py-16 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              Loading your events...
            </p>
          </div>
        ) : events.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {events.map((event) => (
              <div
                key={event._id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
              >
                <img
                  src={event.thumbnailUrl}
                  alt={event.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-5">

                  <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-950 dark:text-green-400">
                    {event.eventType}
                  </span>

                  <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
                    {event.title}
                  </h3>

                  <div className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <p>📅 {event.eventDate}</p>
                    <p>📍 {event.location}</p>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3">

                    <Link
                      href={`/edit-event/${event._id}`}
                      className="rounded-lg border border-green-700 px-3 py-3 text-center font-semibold text-green-700 transition hover:bg-green-50 dark:border-green-500 dark:text-green-400 dark:hover:bg-green-950"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(event._id)}
                      disabled={deletingId === event._id}
                      className="rounded-lg bg-red-600 px-3 py-3 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {deletingId === event._id ? "Deleting..." : "Delete"}
                    </button>

                  </div>
                </div>
              </div>
            ))}

          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-16 text-center dark:border-gray-700 dark:bg-gray-900">
            <div className="text-5xl">📅</div>

            <h3 className="mt-5 text-xl font-semibold text-gray-800 dark:text-white">
              No Events Created Yet
            </h3>

            <p className="mt-2 text-gray-500 dark:text-gray-400">
              You haven't created any events yet.
            </p>

            <Link
              href="/create-event"
              className="mt-6 inline-block rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800"
            >
              Create Your First Event
            </Link>
          </div>
        )}

      </section>

      <Footer />
    </main>
  );
}
