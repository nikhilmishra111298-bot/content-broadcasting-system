import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export default function AccessDenied() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-6">
      <div className="bg-white border shadow-xl rounded-[2rem] p-12 text-center max-w-xl w-full">
        <div className="w-24 h-24 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
          <ShieldAlert size={50} />
        </div>

        <h1 className="text-4xl font-bold mt-8">
          Access Denied
        </h1>

        <p className="text-gray-500 mt-4 leading-7">
          You do not have permission to access this page.
        </p>

        <Link
          href="/login"
          className="inline-block mt-8 bg-black text-white px-8 py-4 rounded-2xl font-semibold hover:bg-gray-800 transition"
        >
          Back To Login
        </Link>
      </div>
    </div>
  );
}