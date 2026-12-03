import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4">

        {/* Logo & Description */}
        <div>
          <Link href="/" className="text-2xl font-bold text-white">
            Social<span className="text-green-500">Connect.</span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
            Connect with your community, participate in meaningful events,
            and work together to create a positive impact.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">
            Quick Links
          </h3>

          <ul className="space-y-3 text-sm">
            <li><Link href="/" className="transition hover:text-green-500">Home</Link></li>
            <li><Link href="/upcoming-events" className="transition hover:text-green-500">Upcoming Events</Link></li>
            <li><Link href="/create-event" className="transition hover:text-green-500">Create Event</Link></li>
            <li><Link href="/joined-events" className="transition hover:text-green-500">Joined Events</Link></li>
          </ul>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">
            Useful Links
          </h3>

          <ul className="space-y-3 text-sm">
            <li><Link href="/login" className="transition hover:text-green-500">Login</Link></li>
            <li><Link href="/register" className="transition hover:text-green-500">Register</Link></li>
            <li><Link href="/manage-events" className="transition hover:text-green-500">Manage Events</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">
            Contact Us
          </h3>

          <ul className="space-y-3 text-sm text-gray-400">
            <li>Habiganj, Bangladesh</li>
            <li>support@socialconnect.com</li>
            <li>Community Support Platform</li>
          </ul>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800">
        <div className="mx-auto max-w-7xl px-6 py-6 text-center text-sm text-gray-500">
          © 2026 SocialConnect. All rights reserved.
        </div>
      </div>
    </footer>
  );
}