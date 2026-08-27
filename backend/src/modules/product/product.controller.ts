import type { Request, Response } from "express";
import { sendList, sendSuccess } from "../../utils/api-response.ts";
import * as productService from "./product.service.ts";
import type {
  CreateProductInput,
  ListProductsQuery,
  ProductIdParams,
  UpdateProductInput,
} from "./product.validation.ts";

export async function list(req: Request, res: Response) {
  const query = req.query as unknown as ListProductsQuery;
  const { items, meta } = await productService.listProducts(query);
  sendList(res, items, meta);
}

export async function getById(req: Request, res: Response) {
  const { id } = req.params as unknown as ProductIdParams;
  const product = await productService.getProductById(id);
  sendSuccess(res, product, "Product retrieved successfully");
}

export async function create(req: Request, res: Response) {
  const input = req.body as CreateProductInput;
  const product = await productService.createProduct(input);
  sendSuccess(res, product, "Product created successfully", 201);
}

export async function update(req: Request, res: Response) {
  const { id } = req.params as unknown as ProductIdParams;
  const input = req.body as UpdateProductInput;
  const product = await productService.updateProduct(id, input);
  sendSuccess(res, product, "Product updated successfully");
}

export async function remove(req: Request, res: Response) {
  const { id } = req.params as unknown as ProductIdParams;
  await productService.deleteProduct(id);
  sendSuccess(res, null, "Product deleted successfully");
}
