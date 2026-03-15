"use client";

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProductById,
  clearSelectedProduct,
  deleteProduct,
} from "@/store/slices/productSlice";
import { AppDispatch, RootState } from "@/store/store";
import { useRouter } from "next/navigation";
import { ArrowLeft, Package, Wallet, Trash2, Edit } from "lucide-react";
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

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = React.use(params);

  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { selectedProduct, loading } = useSelector(
    (state: RootState) => state.products,
  );

  useEffect(() => {
    dispatch(fetchProductById(id));

    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [id, dispatch]);

  const confirmDelete = async () => {
    const result = await dispatch(deleteProduct(Number(id)));
    if (deleteProduct.fulfilled.match(result)) {
      toast.success("Product deleted successfully");
      router.push("/dashboard/products");
    } else {
      toast.error("Failed to delete product");
    }
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );

  if (!selectedProduct)
    return <div className="p-8 text-center">Product not found.</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition font-medium"
        >
          <ArrowLeft size={20} /> Back to List
        </button>

        <div className="flex gap-3">
          <Link
            href={`/dashboard/products/edit/${id}`}
            className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition font-medium"
          >
            <Edit size={18} /> Edit Product
          </Link>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition font-medium border border-red-200">
                <Trash2 size={18} /> Delete
              </button>
            </AlertDialogTrigger>

            <AlertDialogContent className="rounded-2xl bg-white">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-xl font-bold">
                  Are you absolutely sure?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-slate-500">
                  This action cannot be undone. This will permanently delete{" "}
                  <strong>{selectedProduct.title}</strong> from the database.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="gap-2">
                <AlertDialogCancel className="rounded-xl border-slate-200">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={confirmDelete}
                  className="bg-red-600 hover:bg-red-700 text-white rounded-xl"
                >
                  Delete Product
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-8 rounded-2xl border shadow-sm">
        <div className="aspect-square bg-slate-100 rounded-xl overflow-hidden border flex items-center justify-center">
          <div className="relative w-full h-full">
            <Image
              src={selectedProduct?.thumbnail ?? ""}
              alt={selectedProduct?.title ?? "Product Image"}
              fill
              className="object-contain mix-blend-multiply p-4"
              unoptimized
            />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase text-blue-600 bg-blue-50 px-2 py-1 rounded">
              {selectedProduct.category}
            </span>
            <h1 className="text-3xl font-bold text-slate-900 mt-2">
              {selectedProduct.title}
            </h1>
          </div>

          <p className="text-slate-600 leading-relaxed">
            {selectedProduct.description}
          </p>

          <div className="grid grid-cols-2 gap-4 border-y py-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Wallet className="text-blue-600" size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-500">Price</p>
                <p className="font-bold text-xl text-slate-900">
                  ${selectedProduct.price}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-50 rounded-lg">
                <Package className="text-slate-600" size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-500">Stock</p>
                <p className="font-bold text-xl text-slate-900">
                  {selectedProduct.stock}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
