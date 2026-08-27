<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: string;
    id: string;
    label: string;
    type?: string;
    placeholder?: string;
    error?: string;
    required?: boolean;
  }>(),
  { type: "text", placeholder: "", error: "", required: false },
);

defineEmits<{ "update:modelValue": [value: string] }>();
</script>

<template>
  <div>
    <label :for="id" class="mb-1.5 block text-sm font-medium text-slate-700">
      {{ label }}
      <span v-if="required" class="text-rose-500">*</span>
    </label>
    <input
      :id="id"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :aria-invalid="Boolean(error)"
      :aria-describedby="error ? `${id}-error` : undefined"
      class="focus-ring w-full rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400"
      :class="error ? 'border-rose-400' : 'border-slate-300'"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <p v-if="error" :id="`${id}-error`" class="mt-1 text-sm text-rose-600">{{ error }}</p>
  </div>
</template>
