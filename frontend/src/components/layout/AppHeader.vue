<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <header class="border-b border-slate-200 bg-white">
    <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
      <RouterLink to="/" class="focus-ring rounded-lg text-lg font-semibold text-slate-900">
        Product Management
      </RouterLink>
      <RouterLink
        to="/products/new"
        class="focus-ring inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-indigo-700"
      >
        <span aria-hidden="true">+</span>
        Produk Baru
      </RouterLink>
    </div>
  </header>
</template>
