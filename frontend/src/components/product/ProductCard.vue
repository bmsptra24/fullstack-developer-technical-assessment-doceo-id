<script setup lang="ts">
import { computed } from "vue";
import BaseBadge from "@/components/ui/BaseBadge.vue";
import {
  LOW_STOCK_THRESHOLD,
  STOCK_AVAILABLE_BADGE_CLASSES,
  STOCK_LOW_BADGE_CLASSES,
  STOCK_OUT_BADGE_CLASSES,
} from "@/constants/product";
import { formatCurrency } from "@/utils/format";
import type { Product } from "@/types/product";

const props = defineProps<{ product: Product }>();
defineEmits<{
  view: [id: number];
  edit: [id: number];
  delete: [id: number];
}>();

const stockLabel = computed(() => {
  if (props.product.stock === 0) return "Stok habis";
  if (props.product.stock < LOW_STOCK_THRESHOLD) return `Sisa ${props.product.stock}`;
  return `Stok ${props.product.stock}`;
});

const stockBadgeClass = computed(() => {
  if (props.product.stock === 0) return STOCK_OUT_BADGE_CLASSES;
  if (props.product.stock < LOW_STOCK_THRESHOLD) return STOCK_LOW_BADGE_CLASSES;
  return STOCK_AVAILABLE_BADGE_CLASSES;
});
</script>

<template>
  <article
    class="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow duration-150 hover:shadow-md"
  >
    <button
      type="button"
      class="focus-ring block aspect-square w-full overflow-hidden rounded-lg bg-slate-100"
      @click="$emit('view', product.id)"
    >
      <img
        v-if="product.imageUrl"
        :src="product.imageUrl"
        :alt="product.name"
        class="h-full w-full object-cover"
      />
      <div v-else class="flex h-full w-full items-center justify-center text-slate-300">
        <svg class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
          />
        </svg>
      </div>
    </button>

    <div class="mt-3">
      <button
        type="button"
        class="focus-ring block truncate rounded text-left text-sm font-semibold text-slate-900"
        @click="$emit('view', product.id)"
      >
        {{ product.name }}
      </button>

      <p class="mt-1 text-sm font-medium text-slate-700">{{ formatCurrency(product.price) }}</p>

      <div class="mt-2 flex flex-wrap items-center gap-2">
        <BaseBadge v-if="product.category">{{ product.category }}</BaseBadge>
        <BaseBadge :color-class="stockBadgeClass">{{ stockLabel }}</BaseBadge>
      </div>
    </div>

    <div class="mt-3 flex items-center justify-end gap-1 opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus-within:opacity-100">
      <button
        type="button"
        aria-label="Edit produk"
        class="focus-ring rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        @click="$emit('edit', product.id)"
      >
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Hapus produk"
        class="focus-ring rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
        @click="$emit('delete', product.id)"
      >
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
        </svg>
      </button>
    </div>
  </article>
</template>
