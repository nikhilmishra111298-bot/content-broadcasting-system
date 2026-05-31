"use client";

import { useState } from "react";
import { GraduationCap, ShieldCheck, ArrowLeft } from "lucide-react";
import { registerUser } from "@/services/auth.service";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();

  const [selectedRole, setSelectedRole] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const [loading, setLoading] = useState(false);

  const selectRole = (role) => {
    setSelectedRole(role);
    setFormData({ ...formData, role });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await registerUser(formData);
      toast.success("Account created successfully");
      router.push("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  if (!selectedRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center px-6">
        <div className="w-full max-w-5xl bg-white rounded-[2rem] shadow-2xl border overflow-hidden">
          <div className="bg-black text-white p-10 text-center">
            <h1 className="text-4xl font-bold">Create Account</h1>
            <p className="text-gray-300 mt-3">
              Select your account type to continue
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 p-8">
            <button
              onClick={() => selectRole("teacher")}
              className="group border rounded-3xl p-8 text-left hover:bg-black hover:text-white transition"
            >
              <GraduationCap size={46} className="mb-6" />
              <h2 className="text-3xl font-bold mb-3">Teacher Account</h2>
              <p className="text-gray-500 group-hover:text-gray-300">
                Upload content and track approval status from your dashboard.
              </p>
            </button>

            <button
              onClick={() => selectRole("principal")}
              className="group border rounded-3xl p-8 text-left hover:bg-black hover:text-white transition"
            >
              <ShieldCheck size={46} className="mb-6" />
              <h2 className="text-3xl font-bold mb-3">Principal Account</h2>
              <p className="text-gray-500 group-hover:text-gray-300">
                Review, approve, reject and monitor submitted content.
              </p>
            </button>
          </div>

          <p className="text-center text-sm text-gray-500 pb-8">
            Already registered?{" "}
            <Link href="/login" className="font-bold text-black">
              Login
            </Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white rounded-[2rem] shadow-2xl border p-8">
        <button
          onClick={() => setSelectedRole("")}
          className="flex items-center gap-2 text-gray-500 mb-6 hover:text-black"
        >
          <ArrowLeft size={18} /> Back
        </button>

        <h1 className="text-3xl font-bold">
          {selectedRole === "teacher"
            ? "Teacher Registration"
            : "Principal Registration"}
        </h1>

        <p className="text-gray-500 mt-2 mb-8">
          Create your account to continue
        </p>

        <form onSubmit={handleSubmit}>
          <label className="font-semibold text-sm">Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter full name"
            className="w-full mt-2 mb-5 border bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            required
          />

          <label className="font-semibold text-sm">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            className="w-full mt-2 mb-5 border bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />

          <label className="font-semibold text-sm">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Create password"
            className="w-full mt-2 mb-6 border bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            required
          />

          <button
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-black">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}