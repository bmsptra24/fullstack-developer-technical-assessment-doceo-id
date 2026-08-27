import { Router } from "express";
import { productRouter } from "../modules/product/product.routes.ts";

export const apiRouter = Router();

apiRouter.use("/products", productRouter);
