
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function JoinedEvents() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isPending) return;

    if (!session) {
      router.push("/login");
      return;
    }

    const fetchJoinedEvents = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/joinedEvents`,
          {
            credentials: "include",
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setError(data.message || "Failed to fetch joined events.");
          return;
        }

        setEvents(data);
      } catch (error) {
        setError("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchJoinedEvents();
  }, [session, isPending, router]);

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar />

      {/* Page Header */}
      <section className="bg-green-50 px-6 py-16 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl text-center">
          <p className="font-semibold text-green-700 dark:text-green-400">
            YOUR CONTRIBUTION
          </p>

          <h1 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white md:text-5xl">
            Joined Events
          </h1>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600 dark:text-gray-300">
            Explore the events you have joined and continue making
            a positive impact in your community.
          </p>
        </div>
      </section>

      {/* Joined Events Section */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            My Joined Events
          </h2>

          <p className="mt-2 text-gray-600 dark:text-gray-400">
            All the events you are participating in.
          </p>
        </div>

        {loading || isPending ? (
          <div className="py-16 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              Loading joined events...
            </p>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-white py-12 text-center dark:border-red-900 dark:bg-gray-900">
            <p className="font-medium text-red-600 dark:text-red-400">
              {error}
            </p>
          </div>
        ) : events.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {events.map((event) => (
              <div
                key={event._id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
              >
                <Image
                  src={event.thumbnailUrl}
                  alt={event.title}
                  width={600}
                  height={400}
                  unoptimized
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

                  <Link
                    href={`/events/${event._id}`}
                    className="mt-5 inline-block w-full rounded-lg bg-green-700 px-4 py-3 text-center font-semibold text-white transition hover:bg-green-800"
                  >
                    View Details
                  </Link>

                </div>
              </div>
            ))}

          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-16 text-center dark:border-gray-700 dark:bg-gray-900">
            <div className="text-5xl">🤝</div>

            <h3 className="mt-5 text-xl font-semibold text-gray-800 dark:text-white">
              No Joined Events Yet
            </h3>

            <p className="mt-2 text-gray-500 dark:text-gray-400">
              You haven&apos;t joined any events yet.
            </p>

            <Link
              href="/upcoming-events"
              className="mt-6 inline-block rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800"
            >
              Explore Events
            </Link>
          </div>
        )}

      </section>

      <Footer />
    </main>
  );
}
