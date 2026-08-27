import { Router } from "express";
import { validate } from "../../middlewares/validate.ts";
import { asyncHandler } from "../../utils/async-handler.ts";
import * as productController from "./product.controller.ts";
import {
  createProductSchema,
  listProductsQuerySchema,
  productIdParamsSchema,
  updateProductSchema,
} from "./product.validation.ts";

export const productRouter = Router();

productRouter.get(
  "/",
  validate(listProductsQuerySchema, "query"),
  asyncHandler(productController.list),
);

productRouter.get(
  "/:id",
  validate(productIdParamsSchema, "params"),
  asyncHandler(productController.getById),
);

productRouter.post(
  "/",
  validate(createProductSchema, "body"),
  asyncHandler(productController.create),
);

productRouter.put(
  "/:id",
  validate(productIdParamsSchema, "params"),
  validate(updateProductSchema, "body"),
  asyncHandler(productController.update),
);

productRouter.delete(
  "/:id",
  validate(productIdParamsSchema, "params"),
  asyncHandler(productController.remove),
);
