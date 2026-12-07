/**
 * Optional filters for GET /products. Every key is optional and filters
 * combine with AND. The controller converts the raw query strings into
 * these real types using pipes before they reach the service.
 */
export interface ProductFilters {
  category?: string;
  inStock?: boolean;
  minPrice?: number;
  maxPrice?: number;
}
