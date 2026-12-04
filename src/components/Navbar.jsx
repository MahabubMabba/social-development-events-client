
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Upcoming Events", href: "/upcoming-events" },
    { name: "Create Event", href: "/create-event" },
    { name: "Manage Events", href: "/manage-events" },
    { name: "Joined Events", href: "/joined-events" },
  ];

  const handleLogout = async () => {
    try {
      await signOut();
      setProfileOpen(false);
      setMenuOpen(false);
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.log("Logout failed:", error);
    }
  };

  const user = session?.user;

  const profileImage =
    user?.image ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user?.name || "User"
    )}&background=15803d&color=fff`;

  return (
    <nav className="sticky top-0 z-50 border-b bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-green-700"
        >
          SocialConnect
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition ${
                pathname === link.href
                  ? "text-green-700"
                  : "text-gray-600 hover:text-green-700"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Authentication */}
        <div className="hidden items-center gap-4 lg:flex">
          {isPending ? (
            <span className="text-sm text-gray-500">
              Loading...
            </span>
          ) : user ? (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2"
                title={user.name}
              >
                <Image
                  src={profileImage}
                  alt="Profile"
                  width={40}
                  height={40}
                  unoptimized
                  className="h-10 w-10 rounded-full border-2 border-green-600 object-cover"
                />

                <span className="font-semibold text-gray-700">
                  {user.name}
                </span>
              </button>

              {/* Profile Dropdown */}
              {profileOpen && (
                <div className="absolute right-0 mt-3 w-56 rounded-xl border bg-white py-2 shadow-lg">
                  <div className="border-b px-4 py-3">
                    <p className="font-semibold text-gray-800">
                      {user.name}
                    </p>

                    <p className="truncate text-xs text-gray-500">
                      {user.email}
                    </p>
                  </div>

                  <Link
                    href="/create-event"
                    onClick={() => setProfileOpen(false)}
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-green-50"
                  >
                    Create Event
                  </Link>

                  <Link
                    href="/manage-events"
                    onClick={() => setProfileOpen(false)}
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-green-50"
                  >
                    Manage Events
                  </Link>

                  <Link
                    href="/joined-events"
                    onClick={() => setProfileOpen(false)}
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-green-50"
                  >
                    Joined Events
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-3 text-left text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="font-semibold text-gray-700 transition hover:text-green-700"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-lg bg-green-700 px-5 py-2.5 font-semibold text-white transition hover:bg-green-800"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-gray-700 lg:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t bg-white px-6 py-5 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`font-semibold transition ${
                  pathname === link.href
                    ? "text-green-700"
                    : "text-gray-600 hover:text-green-700"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="my-1 border-t" />

            {isPending ? (
              <p className="text-sm text-gray-500">
                Loading...
              </p>
            ) : user ? (
              <>
                <div className="flex items-center gap-3">
                  <Image
                    src={profileImage}
                    alt="Profile"
                    width={40}
                    height={40}
                    unoptimized
                    className="h-10 w-10 rounded-full border-2 border-green-600 object-cover"
                  />

                  <div>
                    <p className="font-semibold text-gray-800">
                      {user.name}
                    </p>

                    <p className="text-xs text-gray-500">
                      {user.email}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="rounded-lg bg-red-50 px-4 py-2 text-left font-semibold text-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="font-semibold text-gray-700"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg bg-green-700 px-5 py-2.5 text-center font-semibold text-white"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
