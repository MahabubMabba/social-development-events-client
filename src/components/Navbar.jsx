
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const router = useRouter();

  const { data: session, isPending } = useSession();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Upcoming Events", href: "/upcoming-events" },
    { name: "Create Event", href: "/create-event" },
    { name: "Joined Events", href: "/joined-events" },
    { name: "Manage Events", href: "/manage-events" },
  ];

  const handleLogout = async () => {
    try {
      await signOut();

      setIsOpen(false);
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
            <>
              <span className="text-sm font-medium text-gray-700">
                {session.user.name}
              </span>

              <button
                onClick={handleLogout}
                className="rounded-lg bg-green-700 px-4 py-2 text-sm font-medium text-white hover:bg-green-800"
              >
                Logout
              </button>
            </>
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
              <span className="text-sm font-medium text-gray-700">
                {session.user.name}
              </span>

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
