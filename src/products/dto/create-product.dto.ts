import type { Product } from '../product.interface.js';

/** Everything a client must send to create a product: all fields except `id`. */
export type CreateProductDto = Omit<Product, 'id'>;
