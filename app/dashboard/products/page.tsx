"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  deleteProduct,
  fetchCategories,
} from "@/store/slices/productSlice";
import { AppDispatch, RootState } from "@/store/store";
import { Search, Plus, Trash2, Eye, Edit } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function ProductListPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [sortBy, setSortBy] = useState("title");
  const [order, setOrder] = useState("asc");

  const dispatch = useDispatch<AppDispatch>();
  const {
    items = [],
    categories,
    loading,
  } = useSelector((state: RootState) => state.products);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      dispatch(
        fetchProducts({
          search: searchTerm,
          category: category,
          sortBy: sortBy,
          order: order,
        }),
      );
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, category, sortBy, order, dispatch]);

  const handleDelete = async (id: number, title: string) => {
    const result = await dispatch(deleteProduct(id));
    if (deleteProduct.fulfilled.match(result)) {
      toast.success("Deleted!", {
        description: `${title} has been removed successfully.`,
      });
    } else {
      toast.error("Failed to delete product");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Products</h1>
        <Link
          href="/dashboard/products/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
        >
          <Plus size={18} /> Add Product
        </Link>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCategory("");
            }}
          />
        </div>

        {/* Filters & Sorting */}
        <div className="flex flex-wrap gap-2">
          <select
            className="border p-2 rounded-xl bg-white capitalize outline-none focus:ring-2 focus:ring-blue-500"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setSearchTerm("");
            }}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.replace("-", " ")}
              </option>
            ))}
          </select>

          <select
            className="border p-2 rounded-xl bg-white outline-none focus:ring-2 focus:ring-blue-500"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="title">Sort by Name</option>
            <option value="price">Sort by Price</option>
          </select>

          <select
            className="border p-2 rounded-xl bg-white outline-none focus:ring-2 focus:ring-blue-500"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="p-4 font-semibold text-slate-700">Product</th>
                <th className="p-4 font-semibold text-slate-700">Category</th>
                <th className="p-4 font-semibold text-slate-700">Price</th>
                <th className="p-4 font-semibold text-slate-700 text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {loading ? (
                <tr>
                  <td colSpan={4} className="p-10 text-center text-slate-500">
                    <div className="flex justify-center items-center gap-2">
                      <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                      Loading products...
                    </div>
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-10 text-center text-slate-500">
                    No products found.
                  </td>
                </tr>
              ) : (
                items.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="p-4 flex items-center gap-3">
                      <div className="relative w-10 h-10 flex-shrink-0">
                        <Image
                          src={product.thumbnail}
                          alt={product.title}
                          fill
                          sizes="40px"
                          className="object-cover rounded bg-slate-100"
                          unoptimized
                        />
                      </div>
                      <span className="font-medium text-slate-900">
                        {product.title}
                      </span>
                    </td>
                    <td className="p-4 capitalize text-slate-600">
                      <span className="bg-slate-100 px-2 py-1 rounded text-xs">
                        {product.category}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-blue-600">
                      ${product.price.toLocaleString()}
                    </td>
                    <td className="p-4">
                      <div className="flex justify-center gap-1">
                        <Link
                          href={`/dashboard/products/${product.id}`}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                          title="View Details"
                        >
                          <Eye size={18} />
                        </Link>
                        <Link
                          href={`/dashboard/products/edit/${product.id}`}
                          className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all"
                          title="Edit Product"
                        >
                          <Edit size={18} />
                        </Link>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <button
                              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                              title="Delete"
                            >
                              <Trash2 size={18} />
                            </button>
                          </AlertDialogTrigger>
                          <AlertDialogContent className="bg-white rounded-2xl shadow-2xl border-none">
                            <AlertDialogHeader>
                              <AlertDialogTitle className="text-xl font-bold">
                                Delete Product?
                              </AlertDialogTitle>
                              <AlertDialogDescription className="text-slate-500">
                                Are you sure you want to delete{" "}
                                <strong>{product.title}</strong>? This action
                                will remove the item from your dashboard.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter className="gap-2">
                              <AlertDialogCancel className="rounded-xl border-slate-200">
                                Cancel
                              </AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() =>
                                  handleDelete(product.id, product.title)
                                }
                                className="bg-red-600 hover:bg-red-700 text-white rounded-xl border-none"
                              >
                                Confirm Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
