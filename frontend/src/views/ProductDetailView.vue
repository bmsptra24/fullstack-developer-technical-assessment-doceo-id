<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import BaseButton from "@/components/ui/BaseButton.vue";
import BaseModal from "@/components/ui/BaseModal.vue";
import ErrorState from "@/components/ui/ErrorState.vue";
import ProductDetail from "@/components/product/ProductDetail.vue";
import { useProduct } from "@/composables/useProduct";
import { useToast } from "@/composables/useToast";
import { ApiError } from "@/lib/http";

const props = defineProps<{ id: string }>();
const router = useRouter();
const toast = useToast();
const { product, loading, error, fetchProduct, remove } = useProduct();

const productId = computed(() => Number(props.id));

onMounted(() => fetchProduct(productId.value));

function goToEdit() {
  router.push({ name: "product-edit", params: { id: productId.value } });
}

const isDeleteModalOpen = ref(false);
const deleting = ref(false);

async function confirmDelete() {
  deleting.value = true;
  try {
    await remove(productId.value);
    toast.success("Produk berhasil dihapus");
    router.push({ name: "products" });
  } catch (caught) {
    toast.error(caught instanceof ApiError ? caught.message : "Gagal menghapus produk");
  } finally {
    deleting.value = false;
    isDeleteModalOpen.value = false;
  }
}
</script>

<template>
  <div class="mx-auto max-w-2xl">
    <ErrorState v-if="error" :message="error" @retry="fetchProduct(productId)" />

    <ProductDetail
      v-else-if="!loading && product"
      :product="product"
      @edit="goToEdit"
      @delete="isDeleteModalOpen = true"
    />

    <BaseModal v-model="isDeleteModalOpen" title="Hapus produk?">
      <p>Tindakan ini tidak bisa dibatalkan. Produk akan dihapus secara permanen.</p>
      <template #footer>
        <BaseButton variant="secondary" size="sm" @click="isDeleteModalOpen = false">Batal</BaseButton>
        <BaseButton variant="danger" size="sm" :loading="deleting" @click="confirmDelete">Hapus</BaseButton>
      </template>
    </BaseModal>
  </div>
</template>
