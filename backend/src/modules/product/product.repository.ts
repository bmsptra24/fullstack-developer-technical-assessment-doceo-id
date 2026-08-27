import { and, asc, desc, eq, ilike, sql, type SQL } from "drizzle-orm";
import { db } from "../../db/index.ts";
import { products, type NewProduct, type Product } from "../../db/schema.ts";
import type { ListProductsQuery } from "./product.validation.ts";

const sortColumnMap = {
  createdAt: products.createdAt,
  price: products.price,
  name: products.name,
} as const;

function buildFilters(filters: Pick<ListProductsQuery, "search" | "category">): SQL | undefined {
  const conditions: SQL[] = [];

  if (filters.search) {
    conditions.push(ilike(products.name, `%${filters.search}%`));
  }
  if (filters.category) {
    conditions.push(eq(products.category, filters.category));
  }

  return conditions.length > 0 ? and(...conditions) : undefined;
}

export async function findMany(query: ListProductsQuery): Promise<Product[]> {
  const where = buildFilters(query);
  const sortColumn = sortColumnMap[query.sortBy];
  const orderFn = query.order === "asc" ? asc : desc;

  return db
    .select()
    .from(products)
    .where(where)
    .orderBy(orderFn(sortColumn))
    .limit(query.limit)
    .offset((query.page - 1) * query.limit);
}

export async function countFiltered(query: ListProductsQuery): Promise<number> {
  const where = buildFilters(query);
  const [row] = await db.select({ count: sql<number>`count(*)::int` }).from(products).where(where);
  return row?.count ?? 0;
}

export async function findById(id: number): Promise<Product | undefined> {
  const [row] = await db.select().from(products).where(eq(products.id, id));
  return row;
}

export async function create(data: NewProduct): Promise<Product> {
  const [row] = await db.insert(products).values(data).returning();
  if (!row) {
    throw new Error("Failed to create product");
  }
  return row;
}

export async function update(id: number, data: Partial<NewProduct>): Promise<Product | undefined> {
  const [row] = await db.update(products).set(data).where(eq(products.id, id)).returning();
  return row;
}

export async function remove(id: number): Promise<boolean> {
  const result = await db.delete(products).where(eq(products.id, id)).returning({ id: products.id });
  return result.length > 0;
}
