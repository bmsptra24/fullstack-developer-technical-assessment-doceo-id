const PRODUCT_CATEGORIES = [
  "Elektronik",
  "Fashion Pria",
  "Furnitur",
  "Kecantikan",
  "Makanan & Minuman",
  "Olahraga",
  "Peralatan Rumah Tangga",
];

export const CATEGORY_OPTIONS: { value: string; label: string }[] = PRODUCT_CATEGORIES.map(
  (category) => ({ value: category, label: category }),
);

export const SORT_OPTIONS: { value: string; label: string }[] = [
  { value: "createdAt", label: "Tanggal dibuat" },
  { value: "price", label: "Harga" },
  { value: "name", label: "Nama" },
];

export const LOW_STOCK_THRESHOLD = 5;

export const STOCK_OUT_BADGE_CLASSES = "bg-rose-100 text-rose-700";
export const STOCK_LOW_BADGE_CLASSES = "bg-amber-100 text-amber-700";
export const STOCK_AVAILABLE_BADGE_CLASSES = "bg-emerald-100 text-emerald-700";
