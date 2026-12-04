
import Link from "next/link";

export default async function EventDetails({ params }) {
  const { id } = await params;

  let event = null;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/events/${id}`,
      {
        cache: "no-store",
      }
    );

    if (response.ok) {
      event = await response.json();
    }
  } catch (error) {
    console.log("Failed to fetch event:", error);
  }

  if (!event) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Event Not Found
          </h1>

          <p className="mt-3 text-gray-600">
            Sorry, this event could not be found.
          </p>

          <Link
            href="/"
            className="mt-6 inline-block rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Event Image */}
      <div className="mx-auto max-w-5xl px-6 pt-10">
        <img
          src={event.thumbnailUrl}
          alt={event.title}
          className="h-[300px] w-full rounded-2xl object-cover md:h-[450px]"
        />
      </div>

      {/* Event Information */}
      <section className="mx-auto max-w-5xl px-6 py-12">
        <div className="rounded-2xl bg-white p-6 shadow-sm md:p-10">
          <span className="inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            {event.eventType}
          </span>

          <h1 className="mt-5 text-3xl font-bold text-gray-900 md:text-4xl">
            {event.title}
          </h1>

          <div className="mt-6 grid gap-4 border-y py-6 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500">Event Date</p>
              <p className="mt-1 font-semibold text-gray-800">
                📅 {event.eventDate}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Event Location</p>
              <p className="mt-1 font-semibold text-gray-800">
                📍 {event.location}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900">
              About This Event
            </h2>

            <p className="mt-4 whitespace-pre-line leading-8 text-gray-600">
              {event.description}
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <button
              disabled
              className="cursor-not-allowed rounded-lg bg-green-700 px-7 py-3 font-semibold text-white opacity-70"
            >
              Join Event
            </button>

            <Link
              href="/upcoming-events"
              className="rounded-lg border border-gray-300 px-7 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
            >
              Back to Events
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
