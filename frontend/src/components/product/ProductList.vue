<script setup lang="ts">
import EmptyState from "@/components/ui/EmptyState.vue";
import ErrorState from "@/components/ui/ErrorState.vue";
import SkeletonCard from "@/components/ui/SkeletonCard.vue";
import ProductCard from "./ProductCard.vue";
import type { Product } from "@/types/product";

const SKELETON_COUNT = 4;

withDefaults(
  defineProps<{
    products: Product[];
    loading: boolean;
    error: string | null;
    isFiltered?: boolean;
  }>(),
  { isFiltered: false },
);

defineEmits<{
  view: [id: number];
  edit: [id: number];
  delete: [id: number];
  retry: [];
}>();
</script>

<template>
  <div>
    <div v-if="loading" class="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <SkeletonCard v-for="n in SKELETON_COUNT" :key="n" />
    </div>

    <ErrorState v-else-if="error" :message="error" @retry="$emit('retry')" />

    <EmptyState
      v-else-if="products.length === 0"
      :title="isFiltered ? 'Tidak ada produk yang cocok' : 'Belum ada produk'"
      :description="isFiltered ? 'Coba ubah kata kunci atau filter pencarian.' : 'Mulai dengan menambahkan produk pertamamu.'"
    />

    <TransitionGroup v-else name="list" tag="div" class="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        @view="$emit('view', $event)"
        @edit="$emit('edit', $event)"
        @delete="$emit('delete', $event)"
      />
    </TransitionGroup>
  </div>
</template>

<style scoped>
.list-enter-active,
.list-leave-active,
.list-move {
  transition: all 0.2s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(4px);
}
</style>
