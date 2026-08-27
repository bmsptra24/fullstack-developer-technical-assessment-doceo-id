<script setup lang="ts">
import { reactive, ref } from "vue";
import BaseButton from "@/components/ui/BaseButton.vue";
import BaseInput from "@/components/ui/BaseInput.vue";
import BaseSelect from "@/components/ui/BaseSelect.vue";
import BaseTextarea from "@/components/ui/BaseTextarea.vue";
import { CATEGORY_OPTIONS } from "@/constants/product";
import type { CreateProductPayload, ProductFormValues } from "@/types/product";

const NAME_MIN_LENGTH = 3;
const NAME_MAX_LENGTH = 150;
const DESCRIPTION_MAX_LENGTH = 1000;

const props = withDefaults(
  defineProps<{
    initialValues?: Partial<ProductFormValues>;
    submitting?: boolean;
  }>(),
  { submitting: false },
);

const emit = defineEmits<{ submit: [payload: CreateProductPayload] }>();

const form = reactive({
  name: props.initialValues?.name ?? "",
  description: props.initialValues?.description ?? "",
  price: props.initialValues?.price ?? "",
  stock: props.initialValues?.stock ?? "0",
  category: props.initialValues?.category ?? "",
  imageUrl: props.initialValues?.imageUrl ?? "",
});

const errors = ref<Partial<Record<keyof typeof form, string>>>({});

function isValidUrl(value: string): boolean {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

function validate(): boolean {
  const nextErrors: typeof errors.value = {};
  const trimmedName = form.name.trim();
  const price = Number(form.price);
  const stock = Number(form.stock);

  if (trimmedName.length < NAME_MIN_LENGTH || trimmedName.length > NAME_MAX_LENGTH) {
    nextErrors.name = `Nama harus antara ${NAME_MIN_LENGTH} sampai ${NAME_MAX_LENGTH} karakter`;
  }

  if (form.description.trim().length > DESCRIPTION_MAX_LENGTH) {
    nextErrors.description = `Deskripsi maksimal ${DESCRIPTION_MAX_LENGTH} karakter`;
  }

  if (form.price === "" || Number.isNaN(price) || price < 0) {
    nextErrors.price = "Harga wajib diisi dan harus lebih dari atau sama dengan 0";
  }

  if (form.stock === "" || Number.isNaN(stock) || !Number.isInteger(stock) || stock < 0) {
    nextErrors.stock = "Stok wajib diisi, bilangan bulat, dan lebih dari atau sama dengan 0";
  }

  if (form.imageUrl.trim() && !isValidUrl(form.imageUrl.trim())) {
    nextErrors.imageUrl = "URL gambar tidak valid";
  }

  errors.value = nextErrors;
  return Object.keys(nextErrors).length === 0;
}

function handleSubmit() {
  if (!validate()) return;

  emit("submit", {
    name: form.name.trim(),
    description: form.description.trim() || undefined,
    price: Number(form.price),
    stock: Number(form.stock),
    category: form.category || undefined,
    imageUrl: form.imageUrl.trim() || undefined,
  });
}
</script>

<template>
  <form class="space-y-5" @submit.prevent="handleSubmit">
    <BaseInput
      id="product-name"
      v-model="form.name"
      label="Nama Produk"
      placeholder="Misal: Kopi Arabika Gayo 250g"
      required
      :error="errors.name"
    />

    <BaseTextarea
      id="product-description"
      v-model="form.description"
      label="Deskripsi"
      placeholder="Detail produk (opsional)"
      :error="errors.description"
    />

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <BaseInput
        id="product-price"
        v-model="form.price"
        type="number"
        label="Harga (Rp)"
        placeholder="0"
        required
        :error="errors.price"
      />
      <BaseInput
        id="product-stock"
        v-model="form.stock"
        type="number"
        label="Stok"
        placeholder="0"
        :error="errors.stock"
      />
    </div>

    <BaseSelect
      id="product-category"
      v-model="form.category"
      label="Kategori"
      placeholder="Tanpa kategori (opsional)"
      :options="CATEGORY_OPTIONS"
    />

    <BaseInput
      id="product-image-url"
      v-model="form.imageUrl"
      label="URL Gambar"
      placeholder="https://... (opsional)"
      :error="errors.imageUrl"
    />

    <div class="flex justify-end gap-3 pt-2">
      <BaseButton type="submit" :loading="submitting" :disabled="submitting">
        Simpan
      </BaseButton>
    </div>
  </form>
</template>
