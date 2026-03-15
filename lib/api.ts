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
  getProducts: async ({ search = "", category = "", sortBy = "title", order = "asc" }) => {
    let url = "";

    if (category) {
      url = `${BASE_URL}/products/category/${category}`;
    } else if (search) {
      url = `${BASE_URL}/products/search?q=${search}`;
    } else {
      url = `${BASE_URL}/products`;
    }

    const separator = url.includes("?") ? "&" : "?";
    url += `${separator}sortBy=${sortBy}&order=${order}`;

    const res = await fetch(url);
    const data = await res.json();
    if (!res.ok) throw new Error("Failed to fetch products");
    return data;
  },

  getCategoryList: async () => {
    const res = await fetch(`${BASE_URL}/products/category-list`);
    if (!res.ok) throw new Error("Failed to fetch categories");
    return res.json();
  },

  getProductsByCategory: async (category: string) => {
    const res = await fetch(`${BASE_URL}/products/category/${category}`);
    if (!res.ok) throw new Error("Failed to fetch products by category");
    return res.json();
  },

  getProductById: async (id: string) => {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    if (!res.ok) throw new Error("Failed to fetch product detail");
    return res.json();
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
    if (!res.ok) throw new Error("Failed to delete product");
    return res.json();
  },
};