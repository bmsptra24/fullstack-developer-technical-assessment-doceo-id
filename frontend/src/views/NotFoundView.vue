<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <div class="flex flex-col items-center justify-center py-24 text-center">
    <p class="text-5xl font-bold text-slate-300">404</p>
    <h1 class="mt-3 text-lg font-semibold text-slate-900">Halaman tidak ditemukan</h1>
    <p class="mt-1 text-sm text-slate-500">Halaman yang kamu cari tidak tersedia.</p>
    <RouterLink
      to="/"
      class="focus-ring mt-6 inline-flex rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
    >
      Kembali ke Daftar Produk
    </RouterLink>
  </div>
</template>
