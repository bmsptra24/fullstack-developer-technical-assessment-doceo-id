<script setup lang="ts">
import { useRouter } from "vue-router";
import ProductForm from "@/components/product/ProductForm.vue";
import { useProduct } from "@/composables/useProduct";
import { useToast } from "@/composables/useToast";
import { ApiError } from "@/lib/http";
import type { CreateProductPayload } from "@/types/product";

const router = useRouter();
const toast = useToast();
const { create, submitting } = useProduct();

async function handleSubmit(payload: CreateProductPayload) {
  try {
    const product = await create(payload);
    toast.success("Produk berhasil dibuat");
    if (product) router.push({ name: "product-detail", params: { id: product.id } });
  } catch (caught) {
    toast.error(caught instanceof ApiError ? caught.message : "Gagal membuat produk");
  }
}
</script>

<template>
  <div class="mx-auto max-w-xl">
    <h1 class="mb-6 text-xl font-semibold text-slate-900">Tambah Produk Baru</h1>
    <div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <ProductForm :submitting="submitting" @submit="handleSubmit" />
    </div>
  </div>
</template>
