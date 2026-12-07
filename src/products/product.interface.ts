/**
 * The shape of a product as it lives in the service's in-memory array.
 * An interface only exists at compile time: TypeScript erases it, so it
 * cannot validate anything at runtime (see ProductBodyPipe for that).
 */
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  sizes: string[];
  colors: string[];
  inStock: boolean;
}
