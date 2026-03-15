"use client";

import Sidebar from "@/components/shared/Sidebar";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const router = useRouter();

  // Proteksi Route: Jika tidak ada user, tendang balik ke login
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar - Shared Component */}
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar Sederhana */}
        <header className="h-16 bg-white border-b flex items-center justify-end px-8">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-600">
              {user?.username}
            </span>
            <img 
              src={user?.image} 
              alt="avatar" 
              className="w-10 h-10 rounded-full border"
            />
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}