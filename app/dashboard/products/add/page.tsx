"use client";

import ProductForm from "@/components/shared/ProductForm";
import { useDispatch, useSelector } from "react-redux";
import { addProduct } from "@/store/slices/productSlice";
import { AppDispatch, RootState } from "@/store/store";
import { useRouter } from "next/navigation";

export default function AddProductPage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { loading } = useSelector((state: RootState) => state.products);

  const handleAdd = async (data: any) => {
    const result = await dispatch(addProduct(data));
    if (addProduct.fulfilled.match(result)) {
      alert("Product added successfully (Simulated)");
      router.push("/dashboard/products");
    }
  };

  return (
    <div className="py-6">
      <ProductForm 
        title="Add New Product" 
        onSubmit={handleAdd} 
        loading={loading} 
      />
    </div>
  );
}