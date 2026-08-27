<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: string;
    id: string;
    label: string;
    placeholder?: string;
    error?: string;
    rows?: number;
  }>(),
  { placeholder: "", error: "", rows: 4 },
);

defineEmits<{ "update:modelValue": [value: string] }>();
</script>

<template>
  <div>
    <label :for="id" class="mb-1.5 block text-sm font-medium text-slate-700">{{ label }}</label>
    <textarea
      :id="id"
      :rows="rows"
      :value="modelValue"
      :placeholder="placeholder"
      :aria-invalid="Boolean(error)"
      :aria-describedby="error ? `${id}-error` : undefined"
      class="focus-ring w-full resize-none rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400"
      :class="error ? 'border-rose-400' : 'border-slate-300'"
      @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />
    <p v-if="error" :id="`${id}-error`" class="mt-1 text-sm text-rose-600">{{ error }}</p>
  </div>
</template>
