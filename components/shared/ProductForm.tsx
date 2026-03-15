"use client";

import { useState, useEffect } from "react";
import { Product } from "@/store/slices/productSlice";

interface ProductFormProps {
  initialData?: Product | null;
  onSubmit: (data: any) => void;
  loading: boolean;
  title: string;
}

export default function ProductForm({ initialData, onSubmit, loading, title }: ProductFormProps) {
  const [formData, setFormData] = useState({
    title: "",
    price: 0,
    description: "",
    category: "",
    stock: 0,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title,
        price: initialData.price,
        description: initialData.description,
        category: initialData.category,
        stock: initialData.stock,
      });
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white p-8 rounded-2xl border shadow-sm max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-slate-800">{title}</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Product Title</label>
          <input
            type="text"
            required
            className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Price ($)</label>
            <input
              type="number"
              required
              className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Stock</label>
            <input
              type="number"
              required
              className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.stock}
              onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
          <input
            type="text"
            required
            className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
          <textarea
            required
            rows={4}
            className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:bg-slate-300"
        >
          {loading ? "Processing..." : initialData ? "Update Product" : "Create Product"}
        </button>
      </form>
    </div>
  );
}