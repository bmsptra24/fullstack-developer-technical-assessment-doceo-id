<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: string;
    id: string;
    label: string;
    options: { value: string; label: string }[];
    placeholder?: string;
    error?: string;
  }>(),
  { placeholder: "", error: "" },
);

defineEmits<{ "update:modelValue": [value: string] }>();
</script>

<template>
  <div>
    <label :for="id" class="mb-1.5 block text-sm font-medium text-slate-700">{{ label }}</label>
    <select
      :id="id"
      :value="modelValue"
      :aria-invalid="Boolean(error)"
      class="focus-ring w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900"
      :class="error ? 'border-rose-400' : 'border-slate-300'"
      @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option v-if="placeholder" value="">{{ placeholder }}</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <p v-if="error" class="mt-1 text-sm text-rose-600">{{ error }}</p>
  </div>
</template>
