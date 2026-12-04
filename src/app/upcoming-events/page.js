
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default async function UpcomingEvents() {
  let events = [];

  // Fetch Upcoming Events From Backend
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/upcomingEvents`,
      {
        cache: "no-store",
      }
    );

    if (response.ok) {
      events = await response.json();
    }
  } catch (error) {
    console.log("Failed to fetch upcoming events:", error);
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar />

      {/* Page Header */}
      <section className="bg-green-50 px-6 py-16 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl text-center">
          <p className="font-semibold text-green-700 dark:text-green-400">
            MAKE AN IMPACT
          </p>

          <h1 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white md:text-5xl">
            Upcoming Events
          </h1>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600 dark:text-gray-300">
            Explore meaningful community events, connect with people,
            and become a part of positive change.
          </p>
        </div>
      </section>

      {/* Events Section */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              All Upcoming Events
            </h2>

            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Find an event and start making a difference.
            </p>
          </div>

          <Link
            href="/create-event"
            className="rounded-lg bg-green-700 px-5 py-3 text-center font-semibold text-white transition hover:bg-green-800"
          >
            + Create Event
          </Link>
        </div>

        {/* Dynamic Event Cards */}
        {events.length > 0 ? (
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

                  <p className="mt-4 line-clamp-2 leading-6 text-gray-600 dark:text-gray-400">
                    {event.description}
                  </p>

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
            <div className="text-5xl">📅</div>

            <h3 className="mt-5 text-xl font-semibold text-gray-800 dark:text-white">
              No Upcoming Events
            </h3>

            <p className="mt-2 text-gray-500 dark:text-gray-400">
              There are no upcoming events at the moment.
            </p>

            <Link
              href="/create-event"
              className="mt-6 inline-block rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800"
            >
              Create an Event
            </Link>
          </div>
        )}

      </section>

      <Footer />
    </main>
  );
}
