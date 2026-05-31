"use client";

import { useEffect, useState } from "react";

import {
  FileText,
  CheckCircle,
  XCircle,
  ExternalLink,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import LoadingCard from "@/components/LoadingCard";
import ProtectedRoute from "@/components/ProtectedRoute";
import {
  getPendingContent,
  approveContent,
  rejectContent,
} from "@/services/content.service";
import toast from "react-hot-toast";

export default function PendingPage() {
  const [content, setContent] = useState([]);
  const [loadingId, setLoadingId] = useState("");
  const [rejectId, setRejectId] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(true);


const fetchPending = async () => {
  try {
    setLoading(true);

    const data = await getPendingContent();
    setContent(data);
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};
   useEffect(() => {
  const loadData = async () => {
    await fetchPending();
  };

  loadData();
}, []);
  const handleApprove = async (id) => {
    setLoadingId(id);

    try {
      await approveContent(id);
      toast.success("Content approved");
      fetchPending();
    } catch {
      toast.error("Approval failed");
    } finally {
      setLoadingId("");
    }
  };

  const openRejectModal = (id) => {
    setRejectId(id);
    setReason("");
  };

  const submitReject = async () => {
    if (!reason.trim()) {
      toast.error("Please enter rejection reason");
      return;
    }

    setLoadingId(rejectId);

    try {
      await rejectContent(rejectId, reason);
      toast.success("Content rejected");
      setRejectId("");
      setReason("");
      fetchPending();
    } catch {
      toast.error("Reject failed");
    } finally {
      setLoadingId("");
    }
  };

  return (
    <ProtectedRoute role="principal">
      <Navbar />

      <main className="min-h-screen bg-slate-100 p-8">
        <div className="mb-8">
          <p className="text-sm font-semibold text-gray-500">
            Principal Panel
          </p>

          <h1 className="text-4xl font-bold text-gray-900">
            Pending Content
          </h1>

          <p className="text-gray-500 mt-2">
            Review and approve teacher uploaded content.
          </p>
        </div>

        {loading ? (
  <div className="grid gap-6">
    <LoadingCard />
    <LoadingCard />
    <LoadingCard />
  </div>
) : content.length === 0 ? (
          <div className="bg-white border rounded-3xl p-12 text-center shadow-sm">
            <FileText size={48} className="mx-auto mb-4 text-gray-400" />
            <h2 className="text-2xl font-bold">No pending content</h2>
            <p className="text-gray-500 mt-2">
              New submissions will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {content.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-3xl border shadow-sm p-6 hover:shadow-xl transition"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {item.title}
                    </h2>

                    <p className="text-gray-500 mt-1">
                      {item.subject}
                    </p>
                  </div>

                  <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold">
                    PENDING
                  </span>
                </div>

                <p className="text-gray-700 mt-5">
                  {item.description || "No description provided."}
                </p>

                <div className="mt-5 bg-slate-50 p-4 rounded-2xl text-sm text-gray-600">
                  Teacher:{" "}
                  <span className="font-semibold text-gray-900">
                    {item.teacher?.name}
                  </span>{" "}
                  | {item.teacher?.email}
                </div>

                <div className="flex flex-wrap gap-3 mt-6">
                  <a
                    href={`http://localhost:5000${item.fileUrl}`}
                    target="_blank"
                    className="inline-flex items-center gap-2 bg-black text-white px-5 py-3 rounded-xl font-semibold hover:bg-gray-800"
                  >
                    View File <ExternalLink size={18} />
                  </a>

                  <button
                    onClick={() => handleApprove(item._id)}
                    disabled={loadingId === item._id}
                    className="inline-flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-green-700 disabled:opacity-60"
                  >
                    <CheckCircle size={18} />
                    Approve
                  </button>

                  <button
                    onClick={() => openRejectModal(item._id)}
                    disabled={loadingId === item._id}
                    className="inline-flex items-center gap-2 bg-red-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-red-700 disabled:opacity-60"
                  >
                    <XCircle size={18} />
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {rejectId && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
            <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl">
              <h2 className="text-2xl font-bold mb-2">
                Reject Content
              </h2>

              <p className="text-gray-500 mb-6">
                Please provide a clear reason for rejection.
              </p>

              <textarea
                rows="5"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Enter rejection reason..."
                className="w-full border bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
              />

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setRejectId("")}
                  className="px-5 py-3 rounded-xl border font-semibold"
                >
                  Cancel
                </button>

                <button
                  onClick={submitReject}
                  disabled={loadingId === rejectId}
                  className="px-5 py-3 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 disabled:opacity-60"
                >
                  {loadingId === rejectId ? "Rejecting..." : "Reject"}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </ProtectedRoute>
  );
}