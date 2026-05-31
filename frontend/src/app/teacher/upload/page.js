"use client";

import { useState } from "react";
import { UploadCloud } from "lucide-react";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import { uploadContent } from "@/services/content.service";
import toast from "react-hot-toast";

export default function UploadPage() {
  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    description: "",
    startTime: "",
    endTime: "",
    rotationDuration: 10,
    file: null,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.file) {
    toast.error("Please select a file");
    return;
  }

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "video/mp4",
    "application/pdf",
    "application/vnd.ms-powerpoint",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ];

  if (!allowedTypes.includes(formData.file.type)) {
    toast.error("Unsupported file type");
    return;
  }

  if (formData.file.size > 20 * 1024 * 1024) {
    toast.error("File size must be less than 20MB");
    return;
  }

  if (
    new Date(formData.endTime) <=
    new Date(formData.startTime)
  ) {
    toast.error("End time must be greater than start time");
    return;
  }

  setLoading(true);

  const data = new FormData();

  data.append("title", formData.title);
  data.append("subject", formData.subject);
  data.append("description", formData.description);
  data.append("startTime", formData.startTime);
  data.append("endTime", formData.endTime);
  data.append("rotationDuration", formData.rotationDuration);
  data.append("file", formData.file);

  try {
    await uploadContent(data);

    toast.success("Content uploaded successfully");

    setFormData({
      title: "",
      subject: "",
      description: "",
      startTime: "",
      endTime: "",
      rotationDuration: 10,
      file: null,
    });

    e.target.reset();
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Upload failed"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <ProtectedRoute role="teacher">
      <Navbar />

      <main className="min-h-screen bg-slate-100 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <p className="text-sm font-semibold text-gray-500">
              Teacher Panel
            </p>

            <h1 className="text-4xl font-bold text-gray-900">
              Upload Content
            </h1>

            <p className="text-gray-500 mt-2">
              Submit educational content for principal approval.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl shadow-sm border p-8"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-black text-white flex items-center justify-center">
                <UploadCloud size={28} />
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  Content Details
                </h2>

                <p className="text-gray-500">
                  Fill all required details before uploading.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="font-semibold text-sm">
                  Title
                </label>

                <input
                  name="title"
                  value={formData.title}
                  placeholder="Enter content title"
                  className="w-full mt-2 border bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-sm">
                  Subject
                </label>

                <input
                  name="subject"
                  value={formData.subject}
                  placeholder="Enter subject"
                  className="w-full mt-2 border bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="font-semibold text-sm">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  placeholder="Enter short description"
                  rows="4"
                  className="w-full mt-2 border bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="font-semibold text-sm">
                  Start Time
                </label>

                <input
                  type="datetime-local"
                  name="startTime"
                  value={formData.startTime}
                  className="w-full mt-2 border bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-sm">
                  End Time
                </label>

                <input
                  type="datetime-local"
                  name="endTime"
                  value={formData.endTime}
                  className="w-full mt-2 border bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-sm">
                  Rotation Duration
                </label>

                <input
                  type="number"
                  name="rotationDuration"
                  value={formData.rotationDuration}
                  placeholder="Example: 10"
                  className="w-full mt-2 border bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="font-semibold text-sm">
                  Upload File
                </label>

                <input
                  type="file"
                  name="file"
                  className="w-full mt-2 border bg-slate-50 p-3 rounded-xl outline-none"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            {formData.file && (
  <div className="md:col-span-2 bg-slate-50 border rounded-2xl p-5">
    <h3 className="font-bold text-lg mb-2">
      File Preview
    </h3>

    <p className="text-gray-600 text-sm">
      File Name:{" "}
      <span className="font-semibold text-black">
        {formData.file.name}
      </span>
    </p>

    <p className="text-gray-600 text-sm mt-1">
      File Type:{" "}
      <span className="font-semibold text-black">
        {formData.file.type || "Unknown"}
      </span>
    </p>

    <p className="text-gray-600 text-sm mt-1">
      File Size:{" "}
      <span className="font-semibold text-black">
        {(formData.file.size / 1024 / 1024).toFixed(2)} MB
      </span>
    </p>
  </div>
)}

            <button
              disabled={loading}
              className="mt-8 bg-black text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-800 disabled:opacity-60"
            >
              {loading ? "Uploading..." : "Submit for Approval"}
            </button>
          </form>
        </div>
      </main>
    </ProtectedRoute>
  );
}