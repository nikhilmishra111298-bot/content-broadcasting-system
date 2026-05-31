import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-6">
      <div className="bg-white border shadow-xl rounded-[2rem] p-12 text-center max-w-xl w-full">
        <h1 className="text-8xl font-bold text-black">
          404
        </h1>

        <h2 className="text-3xl font-bold mt-4">
          Page Not Found
        </h2>

        <p className="text-gray-500 mt-4 leading-7">
          The page you are trying to access does not exist
          or may have been moved.
        </p>

        <Link
          href="/login"
          className="inline-block mt-8 bg-black text-white px-8 py-4 rounded-2xl font-semibold hover:bg-gray-800 transition"
        >
          Go To Login
        </Link>
      </div>
    </div>
  );
}