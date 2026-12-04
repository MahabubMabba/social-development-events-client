
import Link from "next/link";
import JoinEventButton from "@/components/JoinEventButton";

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
      <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6 dark:bg-gray-950">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Event Not Found
          </h1>

          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Sorry, this event could not be found.
          </p>

          <Link
            href="/"
            className="mt-6 inline-block rounded-lg bg-green-700 px-6 py-3 font-medium text-white hover:bg-green-800"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950">

      {/* Event Image */}
      <div className="mx-auto max-w-5xl px-6 pt-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={event.thumbnailUrl}
          alt={event.title}
          className="h-[350px] w-full rounded-2xl object-cover shadow-md"
        />
      </div>

      {/* Event Information */}
      <section className="mx-auto max-w-5xl px-6 py-10">
        <div className="rounded-2xl bg-white p-8 shadow-sm dark:bg-gray-900">

          <span className="inline-block rounded-full bg-green-100 px-4 py-1 text-sm font-medium text-green-700 dark:bg-green-950 dark:text-green-400">
            {event.eventType}
          </span>

          <h1 className="mt-5 text-3xl font-bold text-gray-900 dark:text-white">
            {event.title}
          </h1>

          <div className="mt-5 space-y-3 text-gray-600 dark:text-gray-400">

            <p>
              <span className="font-semibold text-gray-900 dark:text-white">
                Event Date:
              </span>{" "}
              {event.eventDate}
            </p>

            <p>
              <span className="font-semibold text-gray-900 dark:text-white">
                Location:
              </span>{" "}
              {event.location}
            </p>

          </div>

          <div className="mt-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              About This Event
            </h2>

            <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">
              {event.description}
            </p>
          </div>

          {/* Join Event Button */}
          <div className="mt-8">
            <JoinEventButton eventId={event._id.toString()} />
          </div>

          {/* Back to Events */}
          <Link
            href="/upcoming-events"
            className="mt-6 inline-block font-medium text-green-700 hover:underline dark:text-green-400"
          >
            ← Back to Events
          </Link>

        </div>
      </section>
    </main>
  );
}
