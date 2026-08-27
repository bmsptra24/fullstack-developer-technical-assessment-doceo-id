import { AppError } from "../../utils/app-error.ts";
import type { PaginationMeta } from "../../utils/api-response.ts";
import type { Product } from "../../db/schema.ts";
import * as productRepository from "./product.repository.ts";
import type { CreateProductInput, ListProductsQuery, UpdateProductInput } from "./product.validation.ts";

export async function listProducts(
  query: ListProductsQuery,
): Promise<{ items: Product[]; meta: PaginationMeta }> {
  const [items, total] = await Promise.all([
    productRepository.findMany(query),
    productRepository.countFiltered(query),
  ]);

  const meta: PaginationMeta = {
    page: query.page,
    limit: query.limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / query.limit)),
  };

  return { items, meta };
}

export async function getProductById(id: number): Promise<Product> {
  const product = await productRepository.findById(id);
  if (!product) {
    throw AppError.notFound(`Product with id ${id} not found`, "PRODUCT_NOT_FOUND");
  }
  return product;
}

export async function createProduct(input: CreateProductInput): Promise<Product> {
  return productRepository.create({
    name: input.name,
    description: input.description ?? null,
    price: input.price.toFixed(2),
    stock: input.stock,
    category: input.category ?? null,
    imageUrl: input.imageUrl ?? null,
  });
}

export async function updateProduct(id: number, input: UpdateProductInput): Promise<Product> {
  await getProductById(id);

  const updated = await productRepository.update(id, {
    name: input.name,
    description: input.description ?? null,
    price: input.price.toFixed(2),
    stock: input.stock,
    category: input.category ?? null,
    imageUrl: input.imageUrl ?? null,
    updatedAt: new Date(),
  });

  if (!updated) {
    throw AppError.notFound(`Product with id ${id} not found`, "PRODUCT_NOT_FOUND");
  }

  return updated;
}

export async function deleteProduct(id: number): Promise<void> {
  const deleted = await productRepository.remove(id);
  if (!deleted) {
    throw AppError.notFound(`Product with id ${id} not found`, "PRODUCT_NOT_FOUND");
  }
}
