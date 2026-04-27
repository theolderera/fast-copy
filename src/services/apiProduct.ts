import { create } from "zustand";
import { axiosApi } from "../auth/token";

export interface ProductFilters {
  userId?: string;
  productName?: string;
  minPrice?: number;
  maxPrice?: number;
  brandId?: number;
  colorId?: number;
  categoryId?: number;
  subcategoryId?: number;
  pageNumber?: number;
  pageSize?: number;
  condition?: string;
  features?: string[];
  ratings?: string[];
}

export interface Product {
  id: number;
  productName: string;
  image: string;
  price: number;
  discountPrice: number;
  hasDiscount: boolean;
  quantity: number;
  rating?: number;
  brandId?: number;
  categoryId?: number;
}

interface ProductResponseData {
  products: Product[];
  totalRecords?: number;
  totalPages?: number;
  currentPage?: number;
}

interface ProductApiResponse {
  data: ProductResponseData;
  statusCode?: number;
  message?: string;
}

interface Category {
  id: number;
  categoryName: string;
}

interface Brand {
  id: number;
  brandName: string;
}

interface ProductStore {
  data: ProductApiResponse | null;
  productInfo: any;
  categories: Category[];
  brands: Brand[];
  loading: boolean;
  error: string | null;

  getProduct: (filters?: ProductFilters) => Promise<void>;
  getProductById: (id: string | number) => Promise<void>;
  getCategories: () => Promise<void>;
  getBrands: () => Promise<void>;
}

const buildQuery = (filters: ProductFilters = {}) => {
  const params = new URLSearchParams();

  if (filters.userId) params.append("UserId", filters.userId);
  if (filters.productName) params.append("ProductName", filters.productName);
  if (filters.minPrice !== undefined) {
    params.append("MinPrice", String(filters.minPrice));
  }
  if (filters.maxPrice !== undefined) {
    params.append("MaxPrice", String(filters.maxPrice));
  }
  if (filters.brandId !== undefined) {
    params.append("BrandId", String(filters.brandId));
  }
  if (filters.colorId !== undefined) {
    params.append("ColorId", String(filters.colorId));
  }
  if (filters.categoryId !== undefined) {
    params.append("CategoryId", String(filters.categoryId));
  }
  if (filters.subcategoryId !== undefined) {
    params.append("SubcategoryId", String(filters.subcategoryId));
  }
  if (filters.pageNumber !== undefined) {
    params.append("PageNumber", String(filters.pageNumber));
  }
  if (filters.pageSize !== undefined) {
    params.append("PageSize", String(filters.pageSize));
  }
  if (filters.condition && filters.condition !== "any") {
    params.append("Condition", filters.condition);
  }
  if (filters.features?.length) {
    filters.features.forEach((item) => params.append("Features", item));
  }
  if (filters.ratings?.length) {
    filters.ratings.forEach((item) => params.append("Ratings", item));
  }

  return params.toString();
};

export const apiProduct = create<ProductStore>((set) => ({
  data: null,
  productInfo: null,
  categories: [],
  brands: [],
  loading: false,
  error: null,

  getProduct: async (filters = {}) => {
    try {
      set({ loading: true, error: null });

      const query = buildQuery(filters);
      const url = query
        ? `/Product/get-products?${query}`
        : "/Product/get-products";

      const { data } = await axiosApi.get(url);

      set({ data, loading: false });
    } catch (error: any) {
      set({
        error: error?.message || "Error while getting products",
        loading: false,
      });
    }
  },

  getProductById: async (id) => {
    try {
      set({ loading: true, error: null, productInfo: null });

      const { data } = await axiosApi.get(
        `/Product/get-product-by-id?id=${id}`,
      );

      set({
        productInfo: data,
        loading: false,
      });
    } catch (error: any) {
      set({
        error: error?.message || "Error while getting product by id",
        loading: false,
      });
    }
  },

  getCategories: async () => {
    try {
      const { data } = await axiosApi.get("/Category/get-categories");
      set({ categories: data?.data || [] });
    } catch (error) {
      console.error(error);
    }
  },

  getBrands: async () => {
    try {
      const { data } = await axiosApi.get("/Brand/get-brands");
      set({ brands: data?.data || [] });
    } catch (error) {
      console.error(error);
    }
  },
}));
