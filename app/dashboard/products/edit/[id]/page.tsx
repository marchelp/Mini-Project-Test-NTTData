"use client";

import React, { useEffect } from "react";
import ProductForm from "@/components/shared/ProductForm";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById, updateProduct, clearSelectedProduct } from "@/store/slices/productSlice";
import { AppDispatch, RootState } from "@/store/store";
import { useRouter } from "next/navigation";

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { selectedProduct, loading } = useSelector((state: RootState) => state.products);

  useEffect(() => {
    dispatch(fetchProductById(id));
    return () => { dispatch(clearSelectedProduct()); };
  }, [id, dispatch]);

  const handleUpdate = async (formData: any) => {
    const result = await dispatch(updateProduct({ id: Number(id), data: formData }));
    if (updateProduct.fulfilled.match(result)) {
      alert("Product updated successfully (Simulated)");
      router.back();
    }
  };

  if (loading && !selectedProduct) return <p className="text-center p-10">Loading data...</p>;

  return (
    <div className="py-6">
      <ProductForm 
        title="Edit Product" 
        initialData={selectedProduct} 
        onSubmit={handleUpdate} 
        loading={loading} 
      />
    </div>
  );
}