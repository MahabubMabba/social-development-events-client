
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-green-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">

          {/* Hero Content */}
          <div>
            <span className="mb-5 inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
              Together We Can Make a Difference
            </span>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
              Make Your Community
              <span className="text-green-700"> Better Together.</span>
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

          {/* Hero Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=900"
              alt="People participating in a community activity"
              className="h-[350px] w-full rounded-2xl object-cover shadow-xl md:h-[450px]"
            />
          </div>

        </div>
      </section>
    </main>
  );
}
