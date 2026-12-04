
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";

export default function JoinEventButton({ eventId }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleJoinEvent = async () => {
    if (!session) {
      router.push("/login");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/joinedEvents`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ eventId }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to join event");
      }

      setMessage("Successfully joined this event!");
    } catch (error) {
      setMessage(error.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        onClick={handleJoinEvent}
        disabled={loading || isPending}
        className="rounded-lg bg-green-700 px-7 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Joining..." : "Join Event"}
      </button>

      {message && (
        <p className="mt-3 text-sm font-medium text-gray-700">
          {message}
        </p>
      )}
    </div>
  );
}
