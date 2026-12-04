
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-toastify";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { signUp } from "@/lib/auth-client";

export default function Register() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    photoURL: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    // Name Validation
    if (!formData.name.trim()) {
      toast.error("Please enter your name.");
      return;
    }

    // Email Validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      toast.error("Please enter your email address.");
      return;
    }

    if (!emailPattern.test(formData.email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }

    // Photo URL Validation
    try {
      const photoUrl = new URL(formData.photoURL);

      if (
        photoUrl.protocol !== "http:" &&
        photoUrl.protocol !== "https:"
      ) {
        throw new Error("Invalid URL");
      }
    } catch (error) {
      toast.error("Please enter a valid photo URL.");
      return;
    }

    // Password Validation
    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    if (!/[A-Z]/.test(formData.password)) {
      toast.error("Password must contain an uppercase letter.");
      return;
    }

    if (!/[a-z]/.test(formData.password)) {
      toast.error("Password must contain a lowercase letter.");
      return;
    }

    try {
      setLoading(true);

      // Better Auth Registration
      const result = await signUp.email({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        image: formData.photoURL.trim(),
      });

      if (result.error) {
        toast.error(result.error.message || "Registration failed.");
        return;
      }

      // Generate JWT Token
      const jwtResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/jwt/create`,
        {
          method: "POST",
          credentials: "include",
        }
      );

      // Read JWT Response
      const jwtText = await jwtResponse.text();

      let jwtData;

      try {
        jwtData = JSON.parse(jwtText);
      } catch (error) {
        jwtData = {
          message: jwtText || "Invalid response from server.",
        };
      }

      // Console Error Details
      console.log("JWT Status:", jwtResponse.status);
      console.log("JWT Response:", jwtData);

      if (!jwtResponse.ok) {
        toast.error(jwtData.message || "JWT generation failed.");
        return;
      }

      toast.success("Registration Successful!");

      router.push("/");
      router.refresh();

    } catch (error) {
      console.log(error);
      toast.error(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-6 py-12 dark:bg-gray-950">

        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg dark:bg-gray-900">

          <h1 className="text-center text-3xl font-bold text-gray-900 dark:text-white">
            Create Account
          </h1>

          <p className="mt-2 text-center text-gray-600 dark:text-gray-400">
            Join our community and make a difference.
          </p>

          <form onSubmit={handleRegister} className="mt-8 space-y-5">

            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block font-medium text-gray-700 dark:text-gray-300"
              >
                Full Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-green-600 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block font-medium text-gray-700 dark:text-gray-300"
              >
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-green-600 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
              />
            </div>

            {/* Photo URL */}
            <div>
              <label
                htmlFor="photoURL"
                className="mb-2 block font-medium text-gray-700 dark:text-gray-300"
              >
                Photo URL
              </label>

              <input
                id="photoURL"
                name="photoURL"
                type="url"
                value={formData.photoURL}
                onChange={handleChange}
                placeholder="Enter your photo URL"
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-green-600 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block font-medium text-gray-700 dark:text-gray-300"
              >
                Password
              </label>

              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-green-600 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
              />
            </div>

            {/* Register Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Register"}
            </button>

          </form>

          <p className="mt-8 text-center text-gray-600 dark:text-gray-400">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-green-700 hover:underline dark:text-green-400"
            >
              Login
            </Link>
          </p>

        </div>
      </main>

      <Footer />
    </>
  );
}
