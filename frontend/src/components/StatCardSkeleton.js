export default function StatCardSkeleton() {
  return (
    <div className="bg-white rounded-3xl border shadow-sm p-6 animate-pulse">
      <div className="w-12 h-12 rounded-2xl bg-slate-200"></div>
      <div className="h-4 bg-slate-200 rounded-xl w-1/2 mt-6"></div>
      <div className="h-10 bg-slate-200 rounded-xl w-1/3 mt-4"></div>
    </div>
  );
}