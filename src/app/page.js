
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const events = [
  {
    id: 1,
    title: "Community Clean-Up Campaign",
    category: "Cleanup",
    date: "December 15, 2026",
    location: "Habiganj, Bangladesh",
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800",
  },
  {
    id: 2,
    title: "Tree Plantation Program",
    category: "Plantation",
    date: "December 18, 2026",
    location: "Sylhet, Bangladesh",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
  },
  {
    id: 3,
    title: "Winter Clothes Donation",
    category: "Donation",
    date: "December 22, 2026",
    location: "Dhaka, Bangladesh",
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800",
  },
];

export default function Home() {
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
              <a
                href="/upcoming-events"
                className="rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800"
              >
                Explore Events
              </a>

              <a
                href="/create-event"
                className="rounded-lg border border-green-700 px-6 py-3 font-semibold text-green-700 transition hover:bg-green-100"
              >
                Create an Event
              </a>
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

          <a
            href="/upcoming-events"
            className="font-semibold text-green-700 transition hover:text-green-900"
          >
            See All Events →
          </a>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div
              key={event.id}
              className="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <img
                src={event.image}
                alt={event.title}
                className="h-56 w-full object-cover"
              />

              <div className="p-5">
                <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  {event.category}
                </span>

                <h3 className="mt-4 text-xl font-bold text-gray-900">
                  {event.title}
                </h3>

                <div className="mt-4 space-y-2 text-sm text-gray-600">
                  <p>📅 {event.date}</p>
                  <p>📍 {event.location}</p>
                </div>

                <a
                  href={`/events/${event.id}`}
                  className="mt-5 inline-block w-full rounded-lg bg-green-700 px-4 py-3 text-center font-semibold text-white transition hover:bg-green-800"
                >
                  View Details
                </a>
              </div>
            </div>
          ))}
        </div>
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

            {/* Impact Card 1 */}
            <div className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
                🌱
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                A Greener Future
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Participate in plantation and environmental
                activities to make our planet greener.
              </p>
            </div>

            {/* Impact Card 2 */}
            <div className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
                🤝
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                Stronger Communities
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Connect with volunteers and work together
                to build stronger communities.
              </p>
            </div>

            {/* Impact Card 3 */}
            <div className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
                ❤️
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                Helping Others
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Support people in need through donations
                and meaningful community initiatives.
              </p>
            </div>

          </div>
        </div>
      </section>
          <Footer></Footer>

    </main>
  );
}
