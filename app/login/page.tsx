"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "@/store/slices/authSlice"; // Ubah ini
import { useRouter } from "next/navigation";
import { AppDispatch, RootState } from "@/store/store"; // Import tipe untuk TS

export default function LoginPage() {
  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");
  
  // Ambil status loading dari Redux, bukan local state lagi
  const { loading } = useSelector((state: RootState) => state.auth);
  
  const dispatch = useDispatch<AppDispatch>(); // Tambahkan tipe AppDispatch agar tidak error 'any'
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = await dispatch(loginUser({ username, password }));
    
    if (loginUser.fulfilled.match(result)) {
      router.push("/dashboard");
    } else {
      // result.payload berisi pesan error dari rejectWithValue di slice
      alert(result.payload || "Login Failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <form onSubmit={handleLogin} className="w-full max-w-md p-8 bg-white rounded-xl shadow-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-slate-800">Sign In</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-slate-600">Username</label>
            <input 
              type="text" 
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-slate-600">Password</label>
            <input 
              type="password" 
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition disabled:bg-blue-300"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>
      </form>
    </div>
  );
}