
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
    <main className="bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-green-50 dark:bg-gray-900">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="mb-5 inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700 dark:bg-green-900/50 dark:text-green-300">
              Together We Can Make a Difference
            </span>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 dark:text-white md:text-6xl">
              Make Your Community
              <span className="text-green-700 dark:text-green-400">
                {" "}Better Together.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-gray-600 dark:text-gray-300 md:text-lg">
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
                className="rounded-lg border border-green-700 px-6 py-3 font-semibold text-green-700 transition hover:bg-green-100 dark:border-green-400 dark:text-green-400 dark:hover:bg-gray-800"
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
            <p className="mb-2 font-semibold text-green-700 dark:text-green-400">
              MAKE AN IMPACT
            </p>

            <h2 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
              Upcoming Events
            </h2>

            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Discover events and become a part of positive change.
            </p>
          </div>

          <Link
            href="/upcoming-events"
            className="font-semibold text-green-700 transition hover:text-green-900 dark:text-green-400 dark:hover:text-green-300"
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
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
              >
                <img
                  src={event.thumbnailUrl}
                  alt={event.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-5">
                  <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/50 dark:text-green-300">
                    {event.eventType}
                  </span>

                  <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
                    {event.title}
                  </h3>

                  <div className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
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
          <div className="rounded-2xl border border-dashed border-gray-300 py-12 text-center dark:border-gray-700">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
              No Upcoming Events
            </h3>

            <p className="mt-2 text-gray-500 dark:text-gray-400">
              There are no upcoming events at the moment.
            </p>
          </div>
        )}
      </section>

      {/* Our Impact Section */}
      <section className="bg-green-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 font-semibold text-green-700 dark:text-green-400">
              OUR IMPACT
            </p>

            <h2 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
              Small Actions, Big Changes
            </h2>

            <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
              Every small contribution can create a meaningful
              difference in our communities.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:bg-gray-800">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl dark:bg-green-900/50">
                🌱
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                A Greener Future
              </h3>

              <p className="mt-3 leading-7 text-gray-600 dark:text-gray-300">
                Participate in plantation and environmental activities to make our planet greener.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:bg-gray-800">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl dark:bg-green-900/50">
                🤝
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Stronger Communities
              </h3>

              <p className="mt-3 leading-7 text-gray-600 dark:text-gray-300">
                Connect with volunteers and work together to build stronger communities.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:bg-gray-800">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl dark:bg-green-900/50">
                ❤️
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Helping Others
              </h3>

              <p className="mt-3 leading-7 text-gray-600 dark:text-gray-300">
                Support people in need through donations and meaningful community initiatives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 font-semibold text-green-700 dark:text-green-400">
            OUR GALLERY
          </p>

          <h2 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
            Moments That Matter
          </h2>

          <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
            A glimpse of people coming together to make a positive
            difference in their communities.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="group overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800"
              alt="Community volunteers"
              className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
            />
          </div>

          <div className="group overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800"
              alt="Environmental activity"
              className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
            />
          </div>

          <div className="group overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800"
              alt="Volunteers helping people"
              className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
            />
          </div>

          <div className="group overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800"
              alt="Community donation"
              className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
            />
          </div>

          <div className="group overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800"
              alt="Community gathering"
              className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
            />
          </div>

          <div className="group overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800"
              alt="Social development activity"
              className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
            />
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-green-50 px-6 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-5xl rounded-3xl bg-green-700 px-6 py-14 text-center shadow-xl md:px-16">
          <p className="mb-3 font-semibold text-green-200">
            STAY CONNECTED
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Be Part of the Change
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-green-100">
            Stay updated with upcoming community events, volunteer
            opportunities, and inspiring stories. Together, we can
            create a better future.
          </p>

          <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email address"
              className="min-w-0 flex-1 rounded-lg border border-white/30 bg-white px-5 py-3 text-gray-900 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-green-300"
            />

            <button
              type="button"
              className="rounded-lg bg-white px-7 py-3 font-semibold text-green-700 transition hover:bg-green-100"
            >
              Subscribe
            </button>
          </div>

          <p className="mt-4 text-sm text-green-200">
            Join our community and never miss an opportunity to make a difference.
          </p>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
