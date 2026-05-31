"use client";

import { useEffect, useState } from "react";
import LoadingCard from "@/components/LoadingCard";
import {
  FileText,
  CalendarDays,
  ExternalLink,
  Trash2,
  Pencil,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import StatusBadge from "@/components/StatusBadge";
import DeleteModal from "@/components/DeleteModal";

import {
  getMyContent,
  deleteContent,
  updateContent,
} from "@/services/content.service";

import toast from "react-hot-toast";

export default function MyContentPage() {
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);

  const [loadingId, setLoadingId] = useState("");
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState("");

  const [editData, setEditData] = useState({
    title: "",
    subject: "",
    description: "",
    startTime: "",
    endTime: "",
    rotationDuration: 10,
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
  const openEdit = (item) => {
    setEditItem(item);

    setEditData({
      title: item.title,
      subject: item.subject,
      description: item.description || "",
      startTime: item.startTime?.slice(0, 16),
      endTime: item.endTime?.slice(0, 16),
      rotationDuration: item.rotationDuration,
    });
  };

  const handleUpdate = async () => {
    setLoadingId(editItem._id);

    try {
      await updateContent(editItem._id, editData);

      toast.success("Content updated and sent for approval");

      setEditItem(null);

      fetchContent();
    } catch {
      toast.error("Update failed");
    } finally {
      setLoadingId("");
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
  return (
    <ProtectedRoute role="teacher">
      <Navbar />

      <main className="min-h-screen bg-slate-100 p-8">
        <div className="mb-8">
          <p className="text-sm font-semibold text-gray-500">
            Teacher Panel
          </p>

          <h1 className="text-4xl font-bold text-gray-900">
            My Content
          </h1>

          <p className="text-gray-500 mt-2">
            View, edit and manage your uploaded content.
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
            <FileText
              size={48}
              className="mx-auto mb-4 text-gray-400"
            />

            <h2 className="text-2xl font-bold">
              No content uploaded
            </h2>

            <p className="text-gray-500 mt-2">
              Your uploaded content will appear here.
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

                  <StatusBadge status={item.status} />
                </div>

                <p className="text-gray-700 mt-5">
                  {item.description || "No description provided."}
                </p>

                <div className="grid md:grid-cols-2 gap-4 mt-6 text-sm text-gray-500">
                  <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl">
                    <CalendarDays size={18} />
                    Start:{" "}
                    {new Date(item.startTime).toLocaleString()}
                  </div>

                  <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl">
                    <CalendarDays size={18} />
                    End:{" "}
                    {new Date(item.endTime).toLocaleString()}
                  </div>
                </div>

                {item.rejectionReason && (
                  <div className="mt-5 bg-red-50 border border-red-200 p-4 rounded-2xl">
                    <p className="text-red-600 font-medium">
                      Rejection Reason:{" "}
                      {item.rejectionReason}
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
                    onClick={() => openEdit(item)}
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-700"
                  >
                    <Pencil size={18} />
                    Edit
                  </button>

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

        {editItem && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
            <div className="bg-white w-full max-w-2xl rounded-3xl p-8 shadow-2xl">
              <h2 className="text-2xl font-bold mb-2">
                Edit Content
              </h2>

              <p className="text-gray-500 mb-6">
                After update, content will go back to pending approval.
              </p>

              <div className="grid md:grid-cols-2 gap-5">
                <input
                  value={editData.title}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      title: e.target.value,
                    })
                  }
                  placeholder="Title"
                  className="border bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
                />

                <input
                  value={editData.subject}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      subject: e.target.value,
                    })
                  }
                  placeholder="Subject"
                  className="border bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
                />

                <textarea
                  value={editData.description}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      description: e.target.value,
                    })
                  }
                  placeholder="Description"
                  rows="4"
                  className="md:col-span-2 border bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
                />

                <input
                  type="datetime-local"
                  value={editData.startTime}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      startTime: e.target.value,
                    })
                  }
                  className="border bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
                />

                <input
                  type="datetime-local"
                  value={editData.endTime}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      endTime: e.target.value,
                    })
                  }
                  className="border bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
                />

                <input
                  type="number"
                  value={editData.rotationDuration}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      rotationDuration: e.target.value,
                    })
                  }
                  className="border bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div className="flex justify-end gap-3 mt-8">
                <button
                  onClick={() => setEditItem(null)}
                  className="px-5 py-3 rounded-xl border font-semibold"
                >
                  Cancel
                </button>

                <button
                  onClick={handleUpdate}
                  disabled={loadingId === editItem._id}
                  className="px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-60"
                >
                  {loadingId === editItem._id
                    ? "Updating..."
                    : "Update"}
                </button>
              </div>
            </div>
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
  );}
