<script setup lang="ts">
import BaseButton from "./BaseButton.vue";

defineProps<{ message: string }>();
defineEmits<{ retry: [] }>();
</script>

<template>
  <div class="flex flex-col items-center justify-center rounded-xl border border-rose-200 bg-rose-50 px-6 py-16 text-center">
    <svg class="h-10 w-10 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="1.5"
        d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
      />
    </svg>
    <p class="mt-4 text-sm font-medium text-rose-700">{{ message }}</p>
    <BaseButton class="mt-4" variant="secondary" size="sm" @click="$emit('retry')">
      Coba lagi
    </BaseButton>
  </div>
</template>
