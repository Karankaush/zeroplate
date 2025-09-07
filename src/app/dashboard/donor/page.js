"use client";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function Dashboard() {
  const { data: session, status } = useSession();

  if (status === "loading") return <p>Loading...</p>;
  if (!session) return <p>Please login to see dashboard.</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">Welcome, {session.user.name}</h2>
      <p>Role: {session.user.role}</p>

      {/* Donor only */}
      {session.user.role === "donor" && (
        <div className="mt-4">
          <Link
            href="/food/add"
            className="bg-green-500 text-white px-4 py-2 rounded-md"
          >
            Donate Food
          </Link>
        </div>
      )}

      {/* NGO only */}
      {session.user.role === "ngo" && (
        <div className="mt-4 text-blue-600">
          You can claim available food donations.
        </div>
      )}

      {/* Volunteer only */}
      {session.user.role === "volunteer" && (
        <div className="mt-4 text-purple-600">
          You can pick & deliver food donations.
        </div>
      )}
    </div>
  );
}
