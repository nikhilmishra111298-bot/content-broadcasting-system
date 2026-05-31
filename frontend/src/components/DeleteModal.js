"use client";

import { Trash2 } from "lucide-react";

export default function DeleteModal({
  open,
  onClose,
  onConfirm,
  loading,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
      <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mb-5">
          <Trash2 size={30} />
        </div>

        <h2 className="text-2xl font-bold mb-2">
          Delete Content
        </h2>

        <p className="text-gray-500 leading-7">
          Are you sure you want to delete this content?
          This action cannot be undone.
        </p>

        <div className="flex justify-end gap-3 mt-8">
          <button
            onClick={onClose}
            className="px-5 py-3 rounded-xl border font-semibold"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className="px-5 py-3 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}