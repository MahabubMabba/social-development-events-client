
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth";
import { toast } from "react-toastify";

export default function AuthCallback() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (isPending) return;

    const createJWT = async () => {
      if (!session) {
        toast.error("Google login failed. Please try again.");
        router.replace("/login");
        return;
      }

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/jwt/create`,
          {
            method: "POST",
            credentials: "include",
          }
        );

        if (!response.ok) {
          throw new Error("JWT creation failed");
        }

        toast.success("Google login successful!");

        router.replace("/");
        router.refresh();
      } catch (error) {
        console.error("JWT Error:", error);
        toast.error("Authentication failed. Please login again.");
        router.replace("/login");
      }
    };

    createJWT();
  }, [session, isPending, router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-xl font-semibold">
          Completing Google Login...
        </h2>

        <p className="mt-2 text-gray-500">
          Please wait a moment.
        </p>
      </div>
    </div>
  );
}
