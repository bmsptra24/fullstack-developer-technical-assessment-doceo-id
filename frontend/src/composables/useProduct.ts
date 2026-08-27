import { ref } from "vue";
import * as productService from "@/services/product.service";
import { ApiError } from "@/lib/http";
import type { CreateProductPayload, Product, UpdateProductPayload } from "@/types/product";

export function useProduct() {
  const product = ref<Product | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);
  const submitting = ref(false);

  function toErrorMessage(caught: unknown, fallback: string): string {
    return caught instanceof ApiError ? caught.message : fallback;
  }

  async function fetchProduct(id: number) {
    loading.value = true;
    error.value = null;

    try {
      product.value = await productService.getProduct(id);
    } catch (caught) {
      error.value = toErrorMessage(caught, "Gagal memuat detail produk");
    } finally {
      loading.value = false;
    }
  }

  async function create(payload: CreateProductPayload): Promise<Product | null> {
    submitting.value = true;
    try {
      return await productService.createProduct(payload);
    } finally {
      submitting.value = false;
    }
  }

  async function update(id: number, payload: UpdateProductPayload): Promise<Product | null> {
    submitting.value = true;
    try {
      return await productService.updateProduct(id, payload);
    } finally {
      submitting.value = false;
    }
  }

  async function remove(id: number): Promise<void> {
    await productService.deleteProduct(id);
  }

  return {
    product,
    loading,
    error,
    submitting,
    fetchProduct,
    create,
    update,
    remove,
  };
}
