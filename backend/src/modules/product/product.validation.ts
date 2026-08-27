import { z } from "zod";

const NAME_MIN_LENGTH = 3;
const NAME_MAX_LENGTH = 150;
const CATEGORY_MAX_LENGTH = 60;
const DESCRIPTION_MAX_LENGTH = 1000;
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;
const DEFAULT_STOCK = 0;

const sortableColumns = ["name", "price", "createdAt"] as const;

const nameSchema = z
  .string()
  .trim()
  .min(NAME_MIN_LENGTH, `Name must be at least ${NAME_MIN_LENGTH} characters`)
  .max(NAME_MAX_LENGTH, `Name must be at most ${NAME_MAX_LENGTH} characters`);

const descriptionSchema = z
  .string()
  .trim()
  .max(DESCRIPTION_MAX_LENGTH, `Description must be at most ${DESCRIPTION_MAX_LENGTH} characters`)
  .optional();

const priceSchema = z
  .number({ message: "price must be a number" })
  .min(0, "price must be greater than or equal to 0");

const stockSchema = z
  .number({ message: "stock must be a number" })
  .int("stock must be an integer")
  .min(0, "stock must be greater than or equal to 0")
  .default(DEFAULT_STOCK);

const categorySchema = z
  .string()
  .trim()
  .max(CATEGORY_MAX_LENGTH, `Category must be at most ${CATEGORY_MAX_LENGTH} characters`)
  .optional();

const imageUrlSchema = z.string().trim().url("imageUrl must be a valid URL").optional();

export const createProductSchema = z.object({
  name: nameSchema,
  description: descriptionSchema,
  price: priceSchema,
  stock: stockSchema,
  category: categorySchema,
  imageUrl: imageUrlSchema,
});

export const updateProductSchema = createProductSchema;

export const productIdParamsSchema = z.object({
  id: z.coerce
    .number({ message: "id must be a number" })
    .int("id must be an integer")
    .positive("id must be a positive integer"),
});

export const listProductsQuerySchema = z.object({
  search: z.string().trim().min(1).optional(),
  category: z.string().trim().min(1).optional(),
  page: z.coerce.number().int().positive().default(DEFAULT_PAGE),
  limit: z.coerce.number().int().positive().max(MAX_LIMIT).default(DEFAULT_LIMIT),
  sortBy: z.enum(sortableColumns).default("createdAt"),
  order: z.enum(["asc", "desc"]).default("desc"),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type ProductIdParams = z.infer<typeof productIdParamsSchema>;
export type ListProductsQuery = z.infer<typeof listProductsQuerySchema>;
