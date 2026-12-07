import type { CreateProductDto } from './create-product.dto.js';

/** PATCH payload: any subset of the create fields. */
export type UpdateProductDto = Partial<CreateProductDto>; // every field optional
