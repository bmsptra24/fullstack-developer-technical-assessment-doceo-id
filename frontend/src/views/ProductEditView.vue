<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import ProductForm from "@/components/product/ProductForm.vue";
import ErrorState from "@/components/ui/ErrorState.vue";
import { useProduct } from "@/composables/useProduct";
import { useToast } from "@/composables/useToast";
import { ApiError } from "@/lib/http";
import type { CreateProductPayload, ProductFormValues } from "@/types/product";

const props = defineProps<{ id: string }>();
const router = useRouter();
const toast = useToast();
const { product, loading, error, submitting, fetchProduct, update } = useProduct();

const productId = computed(() => Number(props.id));

onMounted(() => fetchProduct(productId.value));

const initialValues = computed<Partial<ProductFormValues> | undefined>(() => {
  if (!product.value) return undefined;
  return {
    name: product.value.name,
    description: product.value.description ?? "",
    price: product.value.price,
    stock: String(product.value.stock),
    category: product.value.category ?? "",
    imageUrl: product.value.imageUrl ?? "",
  };
});

async function handleSubmit(payload: CreateProductPayload) {
  try {
    const updated = await update(productId.value, payload);
    toast.success("Produk berhasil diperbarui");
    if (updated) router.push({ name: "product-detail", params: { id: updated.id } });
  } catch (caught) {
    toast.error(caught instanceof ApiError ? caught.message : "Gagal memperbarui produk");
  }
}
</script>

<template>
  <div class="mx-auto max-w-xl">
    <h1 class="mb-6 text-xl font-semibold text-slate-900">Edit Produk</h1>

    <ErrorState v-if="error" :message="error" @retry="fetchProduct(productId)" />

    <div v-else-if="!loading && product" class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <ProductForm :initial-values="initialValues" :submitting="submitting" @submit="handleSubmit" />
    </div>
  </div>
</template>
