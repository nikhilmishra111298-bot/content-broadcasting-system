"use client";

import { User, Mail, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <Navbar />

      <main className="min-h-screen bg-slate-100 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-[2rem] border shadow-sm overflow-hidden">
            <div className="bg-black h-40"></div>

            <div className="px-8 pb-8">
              <div className="-mt-16">
                <div className="w-32 h-32 rounded-[2rem] bg-white border-8 border-white shadow-xl flex items-center justify-center">
                  <div className="w-full h-full rounded-[1.5rem] bg-black text-white flex items-center justify-center">
                    <User size={50} />
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h1 className="text-4xl font-bold">
                  {user?.name}
                </h1>

                <p className="text-gray-500 mt-2">
                  Content Broadcasting System User
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mt-10">
                <div className="bg-slate-50 border rounded-3xl p-6">
                  <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center mb-4">
                    <Mail size={22} />
                  </div>

                  <p className="text-gray-500 text-sm">
                    Email Address
                  </p>

                  <h2 className="font-bold text-lg mt-2 break-all">
                    {user?.email}
                  </h2>
                </div>

                <div className="bg-slate-50 border rounded-3xl p-6">
                  <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center mb-4">
                    <ShieldCheck size={22} />
                  </div>

                  <p className="text-gray-500 text-sm">
                    Account Role
                  </p>

                  <h2 className="font-bold text-lg mt-2 capitalize">
                    {user?.role}
                  </h2>
                </div>

                <div className="bg-slate-50 border rounded-3xl p-6">
                  <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center mb-4">
                    <User size={22} />
                  </div>

                  <p className="text-gray-500 text-sm">
                    User ID
                  </p>

                  <h2 className="font-bold text-lg mt-2 break-all">
                    {user?.id}
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}