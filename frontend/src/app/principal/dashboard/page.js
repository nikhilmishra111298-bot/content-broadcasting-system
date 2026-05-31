"use client";

import { useEffect, useState } from "react";
import {
  FileText,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import { getPrincipalStats } from "@/services/content.service";

export default function PrincipalDashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  });

  useEffect(() => {
  const loadContent = async () => {
    await fetchContent();
  };

  loadContent();
}, []);

  const fetchStats = async () => {
    try {
      const data = await getPrincipalStats();
      setStats(data);
    } catch (error) {
      console.log(error);
    }
  };

  const cards = [
    { title: "Total Content", value: stats.total, icon: FileText },
    { title: "Pending Review", value: stats.pending, icon: Clock },
    { title: "Approved", value: stats.approved, icon: CheckCircle },
    { title: "Rejected", value: stats.rejected, icon: XCircle },
  ];

  return (
    <ProtectedRoute role="principal">
      <Navbar />

      <main className="min-h-screen bg-slate-100 p-8">
        <div className="mb-8">
          <p className="text-sm font-semibold text-gray-500">
            Principal Panel
          </p>

          <h1 className="text-4xl font-bold text-gray-900">
            Dashboard Overview
          </h1>

          <p className="text-gray-500 mt-2">
            Review submitted content and manage broadcasting approvals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {cards.map((card) => {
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
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
  <a
    href="/principal/pending"
    className="bg-black text-white rounded-3xl p-8 hover:bg-gray-800 transition"
  >
    <h2 className="text-2xl font-bold mb-2">Review Pending Content</h2>
    <p className="text-gray-300">
      Approve or reject teacher uploaded content.
    </p>
  </a>

  <a
    href="/principal/all-content"
    className="bg-white border rounded-3xl p-8 hover:shadow-xl transition"
  >
    <h2 className="text-2xl font-bold mb-2">Manage All Content</h2>
    <p className="text-gray-500">
      Search, filter and manage all submissions.
    </p>
  </a>
</div>
      </main>
    </ProtectedRoute>
  );
}