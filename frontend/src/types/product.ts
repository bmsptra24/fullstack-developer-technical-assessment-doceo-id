export interface Product {
  id: number;
  name: string;
  description: string | null;
  price: string;
  stock: number;
  category: string | null;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProductListMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ProductFormValues {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: string;
  imageUrl: string;
}

export type SortBy = "name" | "price" | "createdAt";
export type SortOrder = "asc" | "desc";

export interface ProductListParams {
  search?: string;
  category?: string;
  page?: number;
  limit?: number;
  sortBy?: SortBy;
  order?: SortOrder;
}

export interface CreateProductPayload {
  name: string;
  description?: string;
  price: number;
  stock: number;
  category?: string;
  imageUrl?: string;
}

export type UpdateProductPayload = CreateProductPayload;
