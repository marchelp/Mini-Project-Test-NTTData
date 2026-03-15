const BASE_URL = "https://dummyjson.com";

export const authService = {
  login: async (credentials: { username: string; password: string }) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...credentials, expiresInMins: 60 }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Login failed");
    return data;
  },
};

export const productService = {
  getProducts: async (search: string = "") => {
    const url = search 
      ? `${BASE_URL}/products/search?q=${search}`
      : `${BASE_URL}/products`;
    const res = await fetch(url);
    const data = await res.json();
    if (!res.ok) throw new Error("Failed to fetch products");
    return data;
  },

  getProductById: async (id: string) => {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    const data = await res.json();
    if (!res.ok) throw new Error("Failed to fetch product detail");
    return data;
  },

  addProduct: async (productData: any) => {
    const res = await fetch(`${BASE_URL}/products/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
    });
    return res.json();
  },

  updateProduct: async (id: number, productData: any) => {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
    });
    return res.json();
  },

  deleteProduct: async (id: number) => {
    const res = await fetch(`${BASE_URL}/products/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) throw new Error("Failed to delete product");
    return data;
  },
};