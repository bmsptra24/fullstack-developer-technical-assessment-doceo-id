<script setup lang="ts">
import AppHeader from "@/components/layout/AppHeader.vue";
import ToastContainer from "@/components/ui/ToastContainer.vue";
</script>

<template>
  <div class="min-h-screen bg-slate-50">
    <AppHeader />
    <main class="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <RouterView />
    </main>
    <ToastContainer />
  </div>
</template>
