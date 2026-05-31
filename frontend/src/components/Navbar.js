"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LogOut,
  User,
  ChevronDown,
  Menu,
  X,

} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

export default function Navbar() {
  const { user, logout } = useAuth();

  const pathname = usePathname();
  const router = useRouter();

    const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const dropdownRef = useRef(null);
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  if (!mounted) {
    return null;
  }

  const handleLogout = () => {
    const confirmLogout = confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    logout();

    toast.success("Logged out successfully");

    router.push("/login");
  };

  const isActive = (path) => pathname === path;

  const linkClass = (path) =>
    `px-4 py-2 rounded-xl transition ${
      isActive(path)
        ? "bg-black text-white"
        : "text-gray-600 hover:bg-gray-100 hover:text-black"
    }`;

  return (
    <nav className="bg-white border-b px-8 py-4 flex justify-between items-center shadow-sm sticky top-0 z-50">
      <Link href="/" className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-black text-white flex items-center justify-center font-bold">
          C
        </div>

        <div>
          <h1 className="font-bold text-xl text-black">
            CBS
          </h1>

          <p className="text-xs text-gray-500">
            Content Broadcasting System
          </p>
        </div>
      </Link>

      <div className="flex gap-2 items-center text-sm font-semibold">
        {user?.role === "teacher" && (
          <>
            <Link
              href="/teacher/dashboard"
              className={linkClass("/teacher/dashboard")}
            >
              Dashboard
            </Link>

            <Link
              href="/teacher/upload"
              className={linkClass("/teacher/upload")}
            >
              Upload
            </Link>

            <Link
              href="/teacher/my-content"
              className={linkClass("/teacher/my-content")}
            >
              My Content
            </Link>
          </>
        )}

        {user?.role === "principal" && (
          <>
            <Link
              href="/principal/dashboard"
              className={linkClass("/principal/dashboard")}
            >
              Dashboard
            </Link>

            <Link
              href="/principal/pending"
              className={linkClass("/principal/pending")}
            >
              Pending
            </Link>

            <Link
              href="/principal/all-content"
              className={linkClass("/principal/all-content")}
            >
              All Content
            </Link>
          </>
        )}

        <div className="relative ml-4" ref={dropdownRef}>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-3 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-2xl transition"
          >
            <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center">
              <User size={18} />
            </div>

            <div className="hidden md:block text-left">
              <p className="text-sm font-bold text-black">
                {user?.name}
              </p>

              <p className="text-xs text-gray-500 capitalize">
                {user?.role}
              </p>
            </div>
            <Link
  href="/profile"
  onClick={() => setMobileOpen(false)}
  className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-slate-50 text-black font-semibold"
>
  <User size={18} />
  Profile
</Link>

            <ChevronDown size={18} />
          </button>

          {open && (
            <div className="absolute right-0 mt-3 w-64 bg-white border shadow-2xl rounded-3xl p-3">
              <div className="p-4 border-b">
                <p className="font-bold text-lg">
                  {user?.name}
                </p>

                <p className="text-sm text-gray-500">
                  {user?.email}
                </p>

                <span className="inline-block mt-3 bg-black text-white text-xs px-3 py-1 rounded-full capitalize">
                  {user?.role}
                </span>
              </div>
              <Link
  href="/profile"
  className="w-full mt-3 flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-slate-100 transition font-semibold"
>
  <User size={18} />
  Profile
</Link>

              <button
                onClick={handleLogout}
                className="w-full mt-3 flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-red-50 text-red-600 transition font-semibold"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}