"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Package, LogOut } from "lucide-react";
import { useDispatch } from "react-redux";
import { setLogout } from "@/store/slices/authSlice";

const menuItems = [
  { name: "Home", href: "/dashboard", icon: Home },
  { name: "Product", href: "/dashboard/products", icon: Package },
];

export default function Sidebar() {
  const pathname = usePathname();
  const dispatch = useDispatch();

  return (
    <aside className="w-64 bg-slate-900 text-white h-screen flex flex-col p-4">
      <h1 className="text-xl font-bold mb-8 px-2 text-blue-400">Mini Project</h1>
      
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <Link 
            key={item.name} 
            href={item.href}
            className={`flex items-center gap-3 p-3 rounded-lg transition ${
              pathname === item.href ? "bg-blue-600" : "hover:bg-slate-800"
            }`}
          >
            <item.icon size={20} />
            {item.name}
          </Link>
        ))}
      </nav>

      <button 
        onClick={() => dispatch(setLogout())}
        className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-600 transition text-red-400 hover:text-white"
      >
        <LogOut size={20} />
        Logout
      </button>
    </aside>
  );
}