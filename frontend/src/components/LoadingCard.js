export default function LoadingCard() {
  return (
    <div className="bg-white rounded-3xl border shadow-sm p-6 animate-pulse">
      <div className="h-6 bg-slate-200 rounded-xl w-1/3 mb-4"></div>
      <div className="h-4 bg-slate-200 rounded-xl w-2/3 mb-3"></div>
      <div className="h-4 bg-slate-200 rounded-xl w-full mb-3"></div>
      <div className="h-4 bg-slate-200 rounded-xl w-1/2"></div>
    </div>
  );
}