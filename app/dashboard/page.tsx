"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchProducts, fetchCategories } from "@/store/slices/productSlice"; // Import thunk
import { Package, Layers, Boxes, Loader2 } from "lucide-react";

export default function DashboardPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);

  const { total, categories, items, loading } = useSelector(
    (state: RootState) => state.products,
  );

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts({}));
    }
    if (categories.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, items.length, categories.length]);

  const totalStock = items.reduce((acc, item) => acc + (item.stock || 0), 0);

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h1 className="text-3xl font-bold text-slate-800">
          Welcome back,{" "}
          <span className="text-blue-600">
            {user?.firstName} {user?.lastName}
          </span>
          ! 👋
        </h1>
        <p className="text-slate-500 mt-2">
          Here&apos;s what&apos;s happening with your store today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Product */}
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 flex items-center justify-between">
          <div>
            <p className="text-blue-600 font-semibold text-sm">Total Product</p>
            {loading ? (
              <Loader2 className="animate-spin text-blue-400 mt-2" size={20} />
            ) : (
              <h3 className="text-3xl font-bold text-slate-800">{total}</h3>
            )}
          </div>
          <div className="bg-blue-600/10 p-3 rounded-lg">
            <Package className="text-blue-600" size={28} />
          </div>
        </div>

        {/* Categories */}
        <div className="bg-green-50 p-6 rounded-xl border border-green-100 flex items-center justify-between">
          <div>
            <p className="text-green-600 font-semibold text-sm">Categories</p>
            {loading ? (
              <Loader2 className="animate-spin text-green-400 mt-2" size={20} />
            ) : (
              <h3 className="text-3xl font-bold text-slate-800">
                {categories.length}
              </h3>
            )}
          </div>
          <div className="bg-green-600/10 p-3 rounded-lg">
            <Layers className="text-green-600" size={28} />
          </div>
        </div>

        {/* Total Stock */}
        <div className="bg-purple-50 p-6 rounded-xl border border-purple-100 flex items-center justify-between">
          <div>
            <p className="text-purple-600 font-semibold text-sm">Total Stock</p>
            {loading ? (
              <Loader2
                className="animate-spin text-purple-400 mt-2"
                size={20}
              />
            ) : (
              <h3 className="text-3xl font-bold text-slate-800">
                {totalStock.toLocaleString()}
              </h3>
            )}
          </div>
          <div className="bg-purple-600/10 p-3 rounded-lg">
            <Boxes className="text-purple-600" size={28} />
          </div>
        </div>
      </div>
    </div>
  );
}
