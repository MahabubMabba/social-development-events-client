
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const router = useRouter();

  const { data: session, isPending } = useSession();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Upcoming Events", href: "/upcoming-events" },
  ];

  const profileLinks = [
    { name: "Create Event", href: "/create-event" },
    { name: "Manage Events", href: "/manage-events" },
    { name: "Joined Events", href: "/joined-events" },
  ];

  const handleLogout = async () => {
    try {
      await signOut();

      setIsOpen(false);
      setProfileOpen(false);

      router.push("/login");
      router.refresh();
    } catch (error) {
      console.log("Logout failed:", error);
    }
  };

  return (
    <nav className="w-full border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-green-700">
          Social<span className="text-gray-900">Connect.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition hover:text-green-700"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          {isPending ? (
            <span className="text-sm text-gray-500">Loading...</span>
          ) : session ? (
            <div className="relative">
              {/* Profile Picture */}
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="group relative flex items-center"
                aria-label="Open profile menu"
              >
                <img
                  src={session.user.image || "https://ui-avatars.com/api/?name=User&background=15803d&color=fff"}
                  alt="Profile"
                  className="h-10 w-10 rounded-full border-2 border-green-700 object-cover"
                />

                {/* Hover Name */}
                <span className="absolute right-0 top-12 z-50 hidden whitespace-nowrap rounded-md bg-gray-900 px-3 py-2 text-xs text-white group-hover:block">
                  {session.user.name}
                </span>
              </button>

              {/* Profile Dropdown */}
              {profileOpen && (
                <div className="absolute right-0 top-14 z-50 w-48 rounded-lg border bg-white py-2 shadow-lg">
                  <div className="border-b px-4 py-2">
                    <p className="text-sm font-semibold text-gray-800">
                      {session.user.name}
                    </p>
                    <p className="truncate text-xs text-gray-500">
                      {session.user.email}
                    </p>
                  </div>

                  {profileLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setProfileOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-700 transition hover:bg-green-50 hover:text-green-700"
                    >
                      {link.name}
                    </Link>
                  ))}

                  <button
                    onClick={handleLogout}
                    className="w-full border-t px-4 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50"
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
                className="rounded-lg px-4 py-2 text-sm font-medium hover:bg-gray-100"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-lg bg-green-700 px-4 py-2 text-sm font-medium text-white hover:bg-green-800"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-2xl md:hidden"
          aria-label="Toggle navigation"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="flex flex-col gap-4 border-t px-6 py-5 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-sm font-medium text-gray-700"
            >
              {link.name}
            </Link>
          ))}

          {isPending ? (
            <span className="text-sm text-gray-500">Loading...</span>
          ) : session ? (
            <>
              {/* Mobile Profile */}
              <div className="flex items-center gap-3 border-t pt-4">
                <img
                  src={session.user.image || "https://ui-avatars.com/api/?name=User&background=15803d&color=fff"}
                  alt="Profile"
                  className="h-10 w-10 rounded-full border-2 border-green-700 object-cover"
                />

                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    {session.user.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {session.user.email}
                  </p>
                </div>
              </div>

              {profileLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-medium text-gray-700 hover:text-green-700"
                >
                  {link.name}
                </Link>
              ))}

              <button
                onClick={handleLogout}
                className="rounded-lg bg-green-700 px-4 py-2 text-center text-sm font-medium text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium"
              >
                Login
              </Link>

              <Link
                href="/register"
                onClick={() => setIsOpen(false)}
                className="rounded-lg bg-green-700 px-4 py-2 text-center text-sm font-medium text-white"
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
