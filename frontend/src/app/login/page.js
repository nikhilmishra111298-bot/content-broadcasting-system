"use client";

import { useState } from "react";
import { GraduationCap, ShieldCheck, ArrowLeft } from "lucide-react";
import { loginUser } from "@/services/auth.service";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [selectedRole, setSelectedRole] = useState("");
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await loginUser(formData);

      if (data.user.role !== selectedRole) {
        toast.error(`Please use ${data.user.role} login panel`);
        return;
      }

      login(data.user, data.token);
      toast.success("Login successful");

      router.push(
        data.user.role === "teacher"
          ? "/teacher/dashboard"
          : "/principal/dashboard"
      );
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  if (!selectedRole) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-200 flex items-center justify-center px-6">
        <div className="w-full max-w-5xl bg-white rounded-4xl shadow-2xl border overflow-hidden">
          <div className="bg-black text-white p-10 text-center">
            <h1 className="text-4xl font-bold">Content Broadcasting System</h1>
            <p className="text-gray-300 mt-3">
              Select your login portal to continue
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 p-8">
            <button
              onClick={() => setSelectedRole("teacher")}
              className="group border rounded-3xl p-8 text-left hover:bg-black hover:text-white transition"
            >
              <GraduationCap size={46} className="mb-6" />
              <h2 className="text-3xl font-bold mb-3">Teacher Login</h2>
              <p className="text-gray-500 group-hover:text-gray-300">
                Upload content, track approvals and manage your broadcasts.
              </p>
            </button>

            <button
              onClick={() => setSelectedRole("principal")}
              className="group border rounded-3xl p-8 text-left hover:bg-black hover:text-white transition"
            >
              <ShieldCheck size={46} className="mb-6" />
              <h2 className="text-3xl font-bold mb-3">Principal Login</h2>
              <p className="text-gray-500 group-hover:text-gray-300">
                Review, approve, reject and monitor all submitted content.
              </p>
            </button>
          </div>

          <p className="text-center text-sm text-gray-500 pb-8">
            New user?{" "}
            <Link href="/register" className="font-bold text-black">
              Create account
            </Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white rounded-4xl shadow-2xl border p-8">
        <button
          onClick={() => setSelectedRole("")}
          className="flex items-center gap-2 text-gray-500 mb-6 hover:text-black"
        >
          <ArrowLeft size={18} /> Back
        </button>

        <h1 className="text-3xl font-bold">
          {selectedRole === "teacher" ? "Teacher Login" : "Principal Login"}
        </h1>

        <p className="text-gray-500 mt-2 mb-8">
          Enter your credentials to continue
        </p>

        <form onSubmit={handleSubmit}>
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
            placeholder="Enter password"
            className="w-full mt-2 mb-6 border bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            required
          />

          <div className="flex justify-end mb-6">
  <button
    type="button"
    onClick={() =>
      toast("Password reset feature will be added soon")
    }
    className="text-sm font-semibold text-gray-600 hover:text-black"
  >
    Forgot password?
  </button>
</div>

          <button
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-bold text-black">
           
           
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}