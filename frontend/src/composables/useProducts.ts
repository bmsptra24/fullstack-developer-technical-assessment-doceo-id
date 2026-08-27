import { computed, reactive, ref, watch } from "vue";
import { listProducts } from "@/services/product.service";
import { ApiError } from "@/lib/http";
import type { Product, ProductListMeta, SortBy, SortOrder } from "@/types/product";

const SEARCH_DEBOUNCE_MS = 400;
const DEFAULT_LIMIT = 10;

interface Filters {
  category: string;
  sortBy: SortBy;
  order: SortOrder;
  page: number;
  limit: number;
}

export function useProducts() {
  const products = ref<Product[]>([]);
  const meta = ref<ProductListMeta | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);
  const hasFetchedOnce = ref(false);

  const searchInput = ref("");
  const appliedSearch = ref("");

  const filters = reactive<Filters>({
    category: "",
    sortBy: "createdAt",
    order: "desc",
    page: 1,
    limit: DEFAULT_LIMIT,
  });

  const isFiltered = computed(() => appliedSearch.value !== "" || filters.category !== "");

  async function fetchProducts() {
    loading.value = true;
    error.value = null;

    try {
      const response = await listProducts({
        search: appliedSearch.value || undefined,
        category: filters.category || undefined,
        sortBy: filters.sortBy,
        order: filters.order,
        page: filters.page,
        limit: filters.limit,
      });
      products.value = response.data;
      meta.value = response.meta;
    } catch (caught) {
      error.value = caught instanceof ApiError ? caught.message : "Gagal memuat daftar produk";
    } finally {
      loading.value = false;
      hasFetchedOnce.value = true;
    }
  }

  let debounceTimer: ReturnType<typeof setTimeout> | undefined;

  watch(searchInput, (value) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      appliedSearch.value = value.trim();
      filters.page = 1;
    }, SEARCH_DEBOUNCE_MS);
  });

  watch([appliedSearch, () => filters.category, () => filters.sortBy, () => filters.order], () => {
    filters.page = 1;
    fetchProducts();
  });

  watch(() => filters.page, fetchProducts);

  function setPage(page: number) {
    filters.page = page;
  }

  function resetFilters() {
    searchInput.value = "";
    appliedSearch.value = "";
    filters.category = "";
    filters.sortBy = "createdAt";
    filters.order = "desc";
    filters.page = 1;
  }

  function removeProductLocally(id: number) {
    products.value = products.value.filter((item) => item.id !== id);
  }

  return {
    products,
    meta,
    loading,
    error,
    hasFetchedOnce,
    searchInput,
    filters,
    isFiltered,
    fetchProducts,
    setPage,
    resetFilters,
    removeProductLocally,
  };
}
