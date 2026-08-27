<script setup lang="ts">
import BaseButton from "@/components/ui/BaseButton.vue";
import { CATEGORY_OPTIONS, SORT_OPTIONS } from "@/constants/product";

const search = defineModel<string>("search", { required: true });
const category = defineModel<string>("category", { required: true });
const sortBy = defineModel<string>("sortBy", { required: true });
const order = defineModel<string>("order", { required: true });

defineEmits<{ reset: [] }>();

const orderOptions = [
  { value: "desc", label: "Terbaru dahulu" },
  { value: "asc", label: "Terlama dahulu" },
];
</script>

<template>
  <div class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <div class="lg:col-span-2">
        <label for="product-search" class="mb-1.5 block text-sm font-medium text-slate-700">Cari</label>
        <input
          id="product-search"
          v-model="search"
          type="search"
          placeholder="Cari berdasarkan nama produk..."
          class="focus-ring w-full rounded-lg border border-slate-300 px-3 py-2 text-sm placeholder:text-slate-400"
        />
      </div>

      <div>
        <label for="product-category" class="mb-1.5 block text-sm font-medium text-slate-700">Kategori</label>
        <select
          id="product-category"
          v-model="category"
          class="focus-ring w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="">Semua kategori</option>
          <option v-for="option in CATEGORY_OPTIONS" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
      </div>

      <div>
        <label for="product-sort" class="mb-1.5 block text-sm font-medium text-slate-700">Urutkan</label>
        <select
          id="product-sort"
          v-model="sortBy"
          class="focus-ring w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option v-for="option in SORT_OPTIONS" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
      </div>
    </div>

    <div class="mt-3 flex flex-wrap items-center justify-between gap-3">
      <div class="flex items-center gap-2">
        <label for="product-order" class="text-sm font-medium text-slate-700">Arah</label>
        <select
          id="product-order"
          v-model="order"
          class="focus-ring rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
        >
          <option v-for="option in orderOptions" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
      </div>

      <BaseButton variant="ghost" size="sm" @click="$emit('reset')">Reset filter</BaseButton>
    </div>
  </div>
</template>
