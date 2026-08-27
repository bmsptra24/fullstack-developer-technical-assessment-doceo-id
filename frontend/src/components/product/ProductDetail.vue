<script setup lang="ts">
import { computed } from "vue";
import BaseBadge from "@/components/ui/BaseBadge.vue";
import BaseButton from "@/components/ui/BaseButton.vue";
import {
  LOW_STOCK_THRESHOLD,
  STOCK_AVAILABLE_BADGE_CLASSES,
  STOCK_LOW_BADGE_CLASSES,
  STOCK_OUT_BADGE_CLASSES,
} from "@/constants/product";
import { formatCurrency, formatDateTime } from "@/utils/format";
import type { Product } from "@/types/product";

const props = defineProps<{ product: Product }>();
defineEmits<{
  edit: [];
  delete: [];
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
  <div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
    <div class="aspect-video w-full overflow-hidden rounded-lg bg-slate-100">
      <img
        v-if="product.imageUrl"
        :src="product.imageUrl"
        :alt="product.name"
        class="h-full w-full object-cover"
      />
      <div v-else class="flex h-full w-full items-center justify-center text-slate-300">
        <svg class="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
          />
        </svg>
      </div>
    </div>

    <div class="mt-6 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 class="text-xl font-semibold text-slate-900">{{ product.name }}</h1>
        <p class="mt-1 text-lg font-medium text-slate-700">{{ formatCurrency(product.price) }}</p>
        <div class="mt-2 flex flex-wrap gap-2">
          <BaseBadge v-if="product.category">{{ product.category }}</BaseBadge>
          <BaseBadge :color-class="stockBadgeClass">{{ stockLabel }}</BaseBadge>
        </div>
      </div>

      <div class="flex gap-2">
        <BaseButton variant="secondary" size="sm" @click="$emit('edit')">Edit</BaseButton>
        <BaseButton variant="danger" size="sm" @click="$emit('delete')">Hapus</BaseButton>
      </div>
    </div>

    <p class="mt-4 whitespace-pre-line text-sm text-slate-600">
      {{ product.description || "Tidak ada deskripsi." }}
    </p>

    <dl class="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 text-sm sm:grid-cols-2">
      <div>
        <dt class="text-slate-400">Dibuat</dt>
        <dd class="mt-0.5 text-slate-700">{{ formatDateTime(product.createdAt) }}</dd>
      </div>
      <div>
        <dt class="text-slate-400">Diperbarui</dt>
        <dd class="mt-0.5 text-slate-700">{{ formatDateTime(product.updatedAt) }}</dd>
      </div>
    </dl>
  </div>
</template>
