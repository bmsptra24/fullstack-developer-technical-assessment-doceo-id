-- Product database schema
-- Jalankan skrip ini di Neon SQL Editor untuk membuat skema secara manual,
-- sebagai alternatif dari menjalankan migration Drizzle (bun run db:migrate).

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  price NUMERIC(12, 2) NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  category VARCHAR(60),
  image_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS products_name_idx ON products USING btree (name);

-- Contoh data awal (opsional, bisa dilewati kalau memakai bun run db:seed)
INSERT INTO products (name, description, price, stock, category, image_url)
VALUES
  ('Kopi Arabika Gayo 250g', 'Biji kopi arabika pilihan dari dataran tinggi Gayo, hasil sangrai medium.', 85000.00, 120, 'Makanan & Minuman', 'https://images.unsplash.com/photo-1564327367919-cb377ea6a88f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
  ('Kemeja Flanel Lengan Panjang', 'Kemeja flanel katun dengan motif kotak-kotak, cocok untuk cuaca dingin.', 159000.00, 45, 'Fashion Pria', 'https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?q=80&w=692&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
  ('Sepatu Lari UltraBoost', 'Sepatu lari dengan bantalan responsif dan upper knit yang breathable.', 1250000.00, 0, 'Olahraga', 'https://images.unsplash.com/photo-1547974009-6fb0db54c905?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
  ('Blender Portable USB', 'Blender mini isi ulang daya USB, cocok untuk membuat jus di perjalanan.', 199000.00, 3, 'Peralatan Rumah Tangga', 'https://images.unsplash.com/photo-1585237672814-8f85a8118bf6?q=80&w=955&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
  ('Meja Kerja Lipat Minimalis', NULL, 450000.00, 18, 'Furnitur', NULL);
