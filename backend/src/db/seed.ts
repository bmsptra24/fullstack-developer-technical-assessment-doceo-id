import { closeDb, db } from "./index.ts";
import { products, type NewProduct } from "./schema.ts";

const seedProducts: NewProduct[] = [
  {
    name: "Kopi Arabika Gayo 250g",
    description: "Biji kopi arabika pilihan dari dataran tinggi Gayo, hasil sangrai medium.",
    price: "85000.00",
    stock: 120,
    category: "Makanan & Minuman",
    imageUrl: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/MTA-52364433/sutoyo_coffee_kopi_arabika_gayo_luwak_250_gram_biji_dan_bubuk_full01_s4s8vxms.webp",
  },
  {
    name: "Kemeja Flanel Lengan Panjang",
    description: "Kemeja flanel katun dengan motif kotak-kotak, cocok untuk cuaca dingin.",
    price: "159000.00",
    stock: 45,
    category: "Fashion Pria",
    imageUrl: "https://img.lazcdn.com/g/p/be1ada263f583e39fcefa03b18e7f437.jpg_720x720q80.jpg",
  },
  {
    name: "Sepatu Lari UltraBoost",
    description: "Sepatu lari dengan bantalan responsif dan upper knit yang breathable.",
    price: "1250000.00",
    stock: 0,
    category: "Olahraga",
    imageUrl: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//109/MTA-52999174/adidas_sepatu_running_adidas_ultraboost_22_w_gw6914_full01_gdmyoyzh.jpg",
  },
  {
    name: "Blender Portable USB",
    description: "Blender mini isi ulang daya USB, cocok untuk membuat jus di perjalanan.",
    price: "199000.00",
    stock: 3,
    category: "Peralatan Rumah Tangga",
    imageUrl: "https://www.cool-mania.net/mini/w-980/data/product/95/8fc8db9333d7598fabdc72c84cce08.jpg",
  },
  {
    name: "Meja Kerja Lipat Minimalis",
    description: null,
    price: "450000.00",
    stock: 18,
    category: "Furnitur",
    imageUrl: 'https://down-id.img.susercontent.com/file/id-11134207-81ztj-me57xiriuygyb6',
  },
  {
    name: "Headset Gaming Wireless",
    description: "Headset gaming dengan mikrofon noise cancelling dan latensi rendah.",
    price: "375000.00",
    stock: 27,
    category: "Elektronik",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG5_DAUmJ6ZtSFnwXI0_l19hmoxxXmO-HUwGimLW5HzEjkA0jUPkRy9WOl&s=10",
  },
  {
    name: "Tas Ransel Anti Air 30L",
    description: "Tas ransel dengan bahan anti air, kompartemen laptop 15 inci.",
    price: "220000.00",
    stock: 4,
    category: "Fashion Pria",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUcaYHPAVna9dJ_wUfCTQxknU5dFz_db2yNyZsg9Hi9BqVzVsfOprUX6g&s=10",
  },
  {
    name: "Skincare Set Perawatan Wajah",
    description: "Paket lengkap facial wash, toner, dan serum untuk kulit berminyak.",
    price: "275000.00",
    stock: 60,
    category: "Kecantikan",
    imageUrl: "https://down-id.img.susercontent.com/file/sg-11134201-81zwc-mivo67txdpmtb7",
  },
  {
    name: "Rak Buku Kayu 5 Susun",
    description: "Rak buku kayu solid dengan lima tingkat, mudah dirakit sendiri.",
    price: "530000.00",
    stock: 12,
    category: "Furnitur",
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhMwDPi3_3Ci-TdShQb78BIfKBuXr5Io4rG-jirY3tyg&s',
  },
  {
    name: "Power Bank 20000mAh Fast Charging",
    description: "Power bank kapasitas besar dengan dukungan fast charging dua arah.",
    price: "245000.00",
    stock: 2,
    category: "Elektronik",
    imageUrl: "https://down-id.img.susercontent.com/file/id-11134207-7r98o-llzvtufa8eyce4",
  },
];

async function seed() {
  const existing = await db.select({ id: products.id }).from(products).limit(1);

  if (existing.length > 0) {
    console.log("Products table already has data, skipping seed.");
    await closeDb();
    return;
  }

  await db.insert(products).values(seedProducts);
  console.log(`Seeded ${seedProducts.length} products.`);
  await closeDb();
}

seed().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
