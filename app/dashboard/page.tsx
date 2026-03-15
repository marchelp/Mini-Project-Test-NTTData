"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

export default function DashboardPage() {
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h1 className="text-3xl font-bold text-slate-800">
          Welcome back, <span className="text-blue-600">{user?.firstName} {user?.lastName}</span>! 👋
        </h1>
        <p className="text-slate-500 mt-2">
          Senang melihatmu kembali. Berikut adalah ringkasan aktivitas aplikasi kamu hari ini.
        </p>
      </div>

      {/* Statistik Sederhana (Opsional - Untuk mempercantik UI) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
          <p className="text-blue-600 font-semibold">Total Product</p>
          <h3 className="text-2xl font-bold">194</h3>
        </div>
        <div className="bg-green-50 p-6 rounded-xl border border-green-100">
          <p className="text-green-600 font-semibold">Categories</p>
          <h3 className="text-2xl font-bold">24</h3>
        </div>
        <div className="bg-purple-50 p-6 rounded-xl border border-purple-100">
          <p className="text-purple-600 font-semibold">Current Session</p>
          <h3 className="text-2xl font-bold">Active</h3>
        </div>
      </div>
    </div>
  );
}