
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Home Page
export default async function Home() {
  let events = [];

  // Fetch Events From Backend
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/upcomingEvents?limit=6`,
      {
        cache: "no-store",
      }
    );

    if (response.ok) {
      events = await response.json();
    }
  } catch (error) {
    console.log("Failed to fetch events:", error);
  }

  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-green-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="mb-5 inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
              Together We Can Make a Difference
            </span>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
              Make Your Community
              <span className="text-green-700">
                {" "}Better Together.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-gray-600 md:text-lg">
              Discover meaningful community events, connect with people,
              and take part in activities that create positive change.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/upcoming-events"
                className="rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800"
              >
                Explore Events
              </Link>

              <Link
                href="/create-event"
                className="rounded-lg border border-green-700 px-6 py-3 font-semibold text-green-700 transition hover:bg-green-100"
              >
                Create an Event
              </Link>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=900"
              alt="Community activity"
              className="h-[350px] w-full rounded-2xl object-cover shadow-xl md:h-[450px]"
            />
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 font-semibold text-green-700">
              MAKE AN IMPACT
            </p>

            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Upcoming Events
            </h2>

            <p className="mt-3 text-gray-600">
              Discover events and become a part of positive change.
            </p>
          </div>

          <Link
            href="/upcoming-events"
            className="font-semibold text-green-700 transition hover:text-green-900"
          >
            See All Events →
          </Link>
        </div>

        {/* Dynamic Event Cards */}
        {events.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event._id}
                className="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={event.thumbnailUrl}
                  alt={event.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-5">
                  <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    {event.eventType}
                  </span>

                  <h3 className="mt-4 text-xl font-bold text-gray-900">
                    {event.title}
                  </h3>

                  <div className="mt-4 space-y-2 text-sm text-gray-600">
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
          <div className="rounded-2xl border border-dashed py-12 text-center">
            <h3 className="text-xl font-semibold text-gray-800">
              No Upcoming Events
            </h3>

            <p className="mt-2 text-gray-500">
              There are no upcoming events at the moment.
            </p>
          </div>
        )}
      </section>

      {/* Our Impact Section */}
      <section className="bg-green-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 font-semibold text-green-700">
              OUR IMPACT
            </p>

            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Small Actions, Big Changes
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Every small contribution can create a meaningful
              difference in our communities.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
                🌱
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                A Greener Future
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Participate in plantation and environmental activities to make our planet greener.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
                🤝
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                Stronger Communities
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Connect with volunteers and work together to build stronger communities.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
                ❤️
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                Helping Others
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Support people in need through donations and meaningful community initiatives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
