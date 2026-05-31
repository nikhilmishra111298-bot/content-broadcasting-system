"use client";

import { useEffect, useState } from "react";
import {
  FileText,
  ExternalLink,
  User,
  Search,
  Trash2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import StatusBadge from "@/components/StatusBadge";
import LoadingCard from "@/components/LoadingCard";
import DeleteModal from "@/components/DeleteModal";
import {
  getAllContent,
  deleteContent,
} from "@/services/content.service";
import toast from "react-hot-toast";

export default function AllContentPage() {
  const [content, setContent] = useState([]);
const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [loadingId, setLoadingId] = useState("");
  const [deleteId, setDeleteId] = useState("");

 useEffect(() => {
  const loadData = async () => {
    await fetchPending();
  };

  loadData();
}, []);

 const fetchContent = async () => {
  try {
    setLoading(true);

    const data = await getAllContent();

    setContent(data);
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};

 const handleDelete = async () => {
  setLoadingId(deleteId);

  try {
    await deleteContent(deleteId);
    toast.success("Content deleted");

    setDeleteId("");

    fetchContent();
  } catch {
    toast.error("Delete failed");
  } finally {
    setLoadingId("");
  }
};
  const filteredContent = content.filter((item) => {
    const matchesSearch =
      item.title?.toLowerCase().includes(search.toLowerCase()) ||
      item.subject?.toLowerCase().includes(search.toLowerCase()) ||
      item.teacher?.name?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = status === "ALL" || item.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <ProtectedRoute role="principal">
      <Navbar />

      <main className="min-h-screen bg-slate-100 p-8">
        <div className="mb-8">
          <p className="text-sm font-semibold text-gray-500">
            Principal Panel
          </p>

          <h1 className="text-4xl font-bold text-gray-900">
            All Content
          </h1>

          <p className="text-gray-500 mt-2">
            Search, filter and manage all submitted content.
          </p>
        </div>

        <div className="bg-white border rounded-3xl p-5 mb-6 shadow-sm flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search by title, subject or teacher..."
              className="w-full border bg-slate-50 pl-11 pr-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="border bg-slate-50 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="ALL">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>

        {loading ? (
  <div className="grid gap-6">
    <LoadingCard />
    <LoadingCard />
    <LoadingCard />
  </div>
) : filteredContent.length === 0 ? (
          <div className="bg-white border rounded-3xl p-12 text-center shadow-sm">
            <FileText size={48} className="mx-auto mb-4 text-gray-400" />
            <h2 className="text-2xl font-bold">No content found</h2>
            <p className="text-gray-500 mt-2">
              Try changing search or filter.
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredContent.map((item) => (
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

                  <StatusBadge status={item.status} />
                </div>

                <p className="text-gray-700 mt-5">
                  {item.description || "No description provided."}
                </p>

                <div className="mt-5 flex items-center gap-2 bg-slate-50 p-4 rounded-2xl text-sm text-gray-600">
                  <User size={18} />
                  Teacher:
                  <span className="font-semibold text-gray-900">
                    {item.teacher?.name}
                  </span>
                  | {item.teacher?.email}
                </div>

                {item.rejectionReason && (
                  <div className="mt-5 bg-red-50 border border-red-200 p-4 rounded-2xl">
                    <p className="text-red-600 font-medium">
                      Rejection Reason: {item.rejectionReason}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-3 mt-6">
                  <a
                    href={`http://localhost:5000${item.fileUrl}`}
                    target="_blank"
                    className="inline-flex items-center gap-2 bg-black text-white px-5 py-3 rounded-xl font-semibold hover:bg-gray-800"
                  >
                    View File <ExternalLink size={18} />
                  </a>

                 <button
  onClick={() => setDeleteId(item._id)}
  className="inline-flex items-center gap-2 bg-red-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-red-700"
>
  <Trash2 size={18} />
  Delete
</button>
                </div>
              </div>
            ))}
          </div>
        )}
        <DeleteModal
  open={!!deleteId}
  onClose={() => setDeleteId("")}
  onConfirm={handleDelete}
  loading={loadingId === deleteId}
/>
      </main>
    </ProtectedRoute>
  );
}