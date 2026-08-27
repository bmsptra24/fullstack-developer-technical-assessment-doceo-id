import { http } from "@/lib/http";
import type {
  CreateProductPayload,
  Product,
  ProductListMeta,
  ProductListParams,
  UpdateProductPayload,
} from "@/types/product";

interface ApiSuccess<T> {
  success: true;
  data: T;
  message: string;
}

interface ApiListSuccess<T> {
  success: true;
  data: T[];
  meta: ProductListMeta;
}

function buildQueryString(params: ProductListParams): string {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.set(key, String(value));
    }
  }

  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

export async function listProducts(params: ProductListParams): Promise<ApiListSuccess<Product>> {
  return http.get<ApiListSuccess<Product>>(`/products${buildQueryString(params)}`);
}

export async function getProduct(id: number): Promise<Product> {
  const response = await http.get<ApiSuccess<Product>>(`/products/${id}`);
  return response.data;
}

export async function createProduct(payload: CreateProductPayload): Promise<Product> {
  const response = await http.post<ApiSuccess<Product>>("/products", payload);
  return response.data;
}

export async function updateProduct(id: number, payload: UpdateProductPayload): Promise<Product> {
  const response = await http.put<ApiSuccess<Product>>(`/products/${id}`, payload);
  return response.data;
}

export async function deleteProduct(id: number): Promise<void> {
  await http.delete<ApiSuccess<null>>(`/products/${id}`);
}
