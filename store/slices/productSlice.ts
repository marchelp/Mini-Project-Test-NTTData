import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { productService } from '@/lib/api';

// 1. Definisikan Interface Product
export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
  stock: number;
}

// 2. Definisikan State
interface ProductState {
  items: Product[];       // Untuk List
  selectedProduct: Product | null; // Untuk Detail & Edit
  total: number;
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  items: [],
  selectedProduct: null,
  total: 0,
  loading: false,
  error: null,
};

// --- 3. ASYNC THUNKS (Logic API) ---

// Fetch semua produk atau Search
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (search: string = "", { rejectWithValue }) => {
    try {
      return await productService.getProducts(search);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

// Fetch satu produk berdasarkan ID
export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id: string, { rejectWithValue }) => {
    try {
      return await productService.getProductById(id);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

// Add Product
export const addProduct = createAsyncThunk(
  'products/addProduct',
  async (productData: any, { rejectWithValue }) => {
    try {
      return await productService.addProduct(productData);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

// Update Product
export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ id, data }: { id: number; data: any }, { rejectWithValue }) => {
    try {
      return await productService.updateProduct(id, data);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

// Delete Product
export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (id: number, { rejectWithValue }) => {
    try {
      await productService.deleteProduct(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

// --- 4. SLICE ---

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    // Reducer untuk membersihkan selectedProduct saat user meninggalkan halaman
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // --- Fetch Products ---
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.products;
        state.total = action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // --- Fetch Product By ID ---
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.selectedProduct = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedProduct = action.payload;
      })

      // --- Add Product ---
      .addCase(addProduct.fulfilled, (state, action) => {
        // Simulasi: tambahkan produk baru ke urutan paling atas di list
        state.items = [action.payload, ...state.items];
      })

      // --- Update Product ---
      .addCase(updateProduct.fulfilled, (state, action) => {
        // Cari produk di list dan update datanya secara lokal
        const index = state.items.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        state.selectedProduct = action.payload;
      })

      // --- Delete Product ---
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload);
      });
  },
});

export const { clearSelectedProduct } = productSlice.actions;
export default productSlice.reducer;