export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="text-center">
        <div className="w-20 h-20 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto"></div>

        <h1 className="text-3xl font-bold mt-8">
          Content Broadcasting System
        </h1>

        <p className="text-gray-500 mt-3">
          Loading, please wait...
        </p>
      </div>
    </div>
  );
}