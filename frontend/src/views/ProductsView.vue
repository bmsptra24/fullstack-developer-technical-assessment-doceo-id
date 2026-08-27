<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import BaseButton from "@/components/ui/BaseButton.vue";
import BaseModal from "@/components/ui/BaseModal.vue";
import ProductFilterBar from "@/components/product/ProductFilterBar.vue";
import ProductList from "@/components/product/ProductList.vue";
import { useProducts } from "@/composables/useProducts";
import { useToast } from "@/composables/useToast";
import * as productService from "@/services/product.service";
import { ApiError } from "@/lib/http";

const router = useRouter();
const toast = useToast();

const {
  products,
  meta,
  loading,
  error,
  hasFetchedOnce,
  searchInput,
  filters,
  isFiltered,
  fetchProducts,
  setPage,
  resetFilters,
  removeProductLocally,
} = useProducts();

onMounted(fetchProducts);

function handleView(id: number) {
  router.push({ name: "product-detail", params: { id } });
}

function handleEdit(id: number) {
  router.push({ name: "product-edit", params: { id } });
}

const deleteTargetId = ref<number | null>(null);
const deleting = ref(false);
const isDeleteModalOpen = computed({
  get: () => deleteTargetId.value !== null,
  set: (value: boolean) => {
    if (!value) deleteTargetId.value = null;
  },
});

function handleDeleteRequest(id: number) {
  deleteTargetId.value = id;
}

async function confirmDelete() {
  if (deleteTargetId.value === null) return;
  deleting.value = true;

  try {
    await productService.deleteProduct(deleteTargetId.value);
    removeProductLocally(deleteTargetId.value);
    toast.success("Produk berhasil dihapus");
    deleteTargetId.value = null;
  } catch (caught) {
    toast.error(caught instanceof ApiError ? caught.message : "Gagal menghapus produk");
  } finally {
    deleting.value = false;
  }
}
</script>

<template>
  <div class="space-y-6">
    <ProductFilterBar
      v-model:search="searchInput"
      v-model:category="filters.category"
      v-model:sort-by="filters.sortBy"
      v-model:order="filters.order"
      @reset="resetFilters"
    />

    <ProductList
      :products="products"
      :loading="loading && !hasFetchedOnce"
      :error="error"
      :is-filtered="isFiltered"
      @view="handleView"
      @edit="handleEdit"
      @delete="handleDeleteRequest"
      @retry="fetchProducts"
    />

    <div v-if="meta && meta.totalPages > 1" class="flex items-center justify-center gap-3">
      <BaseButton
        variant="secondary"
        size="sm"
        :disabled="filters.page <= 1"
        @click="setPage(filters.page - 1)"
      >
        Sebelumnya
      </BaseButton>
      <span class="text-sm text-slate-600">Halaman {{ meta.page }} dari {{ meta.totalPages }}</span>
      <BaseButton
        variant="secondary"
        size="sm"
        :disabled="filters.page >= meta.totalPages"
        @click="setPage(filters.page + 1)"
      >
        Berikutnya
      </BaseButton>
    </div>

    <BaseModal v-model="isDeleteModalOpen" title="Hapus produk?">
      <p>Tindakan ini tidak bisa dibatalkan. Produk akan dihapus secara permanen.</p>
      <template #footer>
        <BaseButton variant="secondary" size="sm" @click="deleteTargetId = null">Batal</BaseButton>
        <BaseButton variant="danger" size="sm" :loading="deleting" @click="confirmDelete">Hapus</BaseButton>
      </template>
    </BaseModal>
  </div>
</template>
