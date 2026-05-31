"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-6">
      <div className="bg-white border shadow-xl rounded-[2rem] p-12 text-center max-w-xl w-full">
        <h1 className="text-7xl font-bold text-red-600">
          Error
        </h1>

        <h2 className="text-3xl font-bold mt-4">
          Something went wrong
        </h2>

        <p className="text-gray-500 mt-4 leading-7">
          An unexpected error occurred while processing your request.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center mt-8">
          <button
            onClick={() => reset()}
            className="bg-black text-white px-8 py-4 rounded-2xl font-semibold hover:bg-gray-800 transition"
          >
            Try Again
          </button>

          <Link
            href="/login"
            className="border px-8 py-4 rounded-2xl font-semibold hover:bg-slate-50 transition"
          >
            Go To Login
          </Link>
        </div>
      </div>
    </div>
  );
}