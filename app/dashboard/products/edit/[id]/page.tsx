"use client";

import React, { useEffect } from "react";
import ProductForm from "@/components/shared/ProductForm";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProductById,
  updateProduct,
  clearSelectedProduct,
} from "@/store/slices/productSlice";
import { AppDispatch, RootState } from "@/store/store";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function EditProductPage({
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

  const handleUpdate = async (formData: any) => {
    const result = await dispatch(
      updateProduct({ id: Number(id), data: formData }),
    );
    if (updateProduct.fulfilled.match(result)) {
      toast.success("Product updated", {
        description: `${formData.title} has been successfully updated.`,
      });
      router.back();
    } else {
        toast.error("Failed to update product", {
        description: "An error occurred while saving the changes.",
      });
    }
  };

  if (loading && !selectedProduct)
    return <p className="text-center p-10">Loading data...</p>;

  return (
    <div className="py-6">
      <ProductForm
        key={selectedProduct?.id}
        initialData={selectedProduct}
        onSubmit={handleUpdate}
        loading={loading}
        title="Edit Product"
      />
    </div>
  );
}
