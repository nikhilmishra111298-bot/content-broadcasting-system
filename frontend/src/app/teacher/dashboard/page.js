"use client";

import { useEffect, useState } from "react";
import {
  UploadCloud,
  Clock,
  CheckCircle,
  XCircle,
  Copy,
  ExternalLink,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import StatCardSkeleton from "@/components/StatCardSkeleton";
import { getTeacherStats } from "@/services/content.service";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

export default function TeacherDashboard() {
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  });

 useEffect(() => {
  const fetchContent = async () => {
    try {
      setLoading(true);

      const data = await getMyContent();

      setContent(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  fetchContent();
}, []);

  const liveLink =
    typeof window !== "undefined" && user?.id
      ? `${window.location.origin}/live/${user.id}`
      : "";

  const copyLiveLink = async () => {
    if (!liveLink) {
      toast.error("Live link not ready");
      return;
    }

    await navigator.clipboard.writeText(liveLink);
    toast.success("Live link copied");
  };

  const cards = [
    { title: "Total Uploads", value: stats.total, icon: UploadCloud },
    { title: "Pending Review", value: stats.pending, icon: Clock },
    { title: "Approved", value: stats.approved, icon: CheckCircle },
    { title: "Rejected", value: stats.rejected, icon: XCircle },
  ];

  return (
    <ProtectedRoute role="teacher">
      <Navbar />

      <main className="min-h-screen bg-slate-100 p-8">
        <div className="mb-8">
          <p className="text-sm font-semibold text-gray-500">
            Teacher Panel
          </p>

          <h1 className="text-4xl font-bold text-gray-900">
            Dashboard Overview
          </h1>

          <p className="text-gray-500 mt-2">
            Track your uploaded content and approval status.
          </p>
        </div>

        <div className="bg-white border rounded-3xl p-6 mb-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-2">
            Public Live Broadcasting Link
          </h2>

          <p className="text-gray-500 mb-4">
            Share this link to display approved active content.
          </p>

          <div className="flex flex-col md:flex-row gap-3">
            <input
              value={liveLink}
              readOnly
              className="flex-1 border bg-slate-50 p-3 rounded-xl outline-none"
            />

            <button
              onClick={copyLiveLink}
              className="inline-flex items-center justify-center gap-2 bg-black text-white px-5 py-3 rounded-xl font-semibold hover:bg-gray-800"
            >
              <Copy size={18} />
              Copy
            </button>

            <a
              href={liveLink || "#"}
              target="_blank"
              className="inline-flex items-center justify-center gap-2 border px-5 py-3 rounded-xl font-semibold hover:bg-slate-50"
            >
              <ExternalLink size={18} />
              Open
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {loading ? (
            <>
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
            </>
          ) : (
            cards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.title}
                  className="bg-white rounded-3xl border shadow-sm p-6 hover:shadow-xl transition"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center">
                      <Icon size={24} />
                    </div>

                    <span className="text-xs font-semibold text-gray-400">
                      CBS
                    </span>
                  </div>

                  <h2 className="text-gray-500 mt-6">
                    {card.title}
                  </h2>

                  <p className="text-5xl font-bold mt-2">
                    {card.value}
                  </p>
                </div>
              );
            })
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
  {/* stats cards */}
</div>

<div className="grid md:grid-cols-2 gap-6 mt-8">
  <a
    href="/teacher/upload"
    className="bg-black text-white rounded-3xl p-8 hover:bg-gray-800 transition"
  >
    <h2 className="text-2xl font-bold mb-2">
      Upload New Content
    </h2>

    <p className="text-gray-300">
      Submit new educational content for approval.
    </p>
  </a>

  <a
    href="/teacher/my-content"
    className="bg-white border rounded-3xl p-8 hover:shadow-xl transition"
  >
    <h2 className="text-2xl font-bold mb-2">
      View My Content
    </h2>

    <p className="text-gray-500">
      Check approval status, edit or delete content.
    </p>
  </a>
</div>

</main>
    </ProtectedRoute>
  );
}