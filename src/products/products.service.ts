import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateProductDto } from './dto/create-product.dto.js';
import type { ProductFilters } from './dto/product-filters.dto.js';
import type { UpdateProductDto } from './dto/update-product.dto.js';
import type { Product } from './product.interface.js';

/**
 * Provider that owns all product data and data rules.
 * Nothing HTTP-specific lives here, except NotFoundException, which Nest
 * turns into a 404 response for us.
 */
@Injectable()
export class ProductsService {
  /** In-memory "database". Resets every time the app restarts. */
  private products: Product[] = [
    {
      id: 1,
      name: 'Classic Cotton Tee',
      description: 'Heavyweight 220gsm crew neck t-shirt.',
      price: 450,
      category: 't-shirts',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['white', 'black', 'navy'],
      inStock: true,
    },
    {
      id: 2,
      name: 'Oversized Graphic Tee',
      description: 'Boxy fit tee with a screen-printed back graphic.',
      price: 650,
      category: 't-shirts',
      sizes: ['M', 'L', 'XL'],
      colors: ['black', 'sand'],
      inStock: true,
    },
    {
      id: 3,
      name: 'Pocket Henley Tee',
      description: 'Soft slub cotton henley with a chest pocket.',
      price: 520,
      category: 't-shirts',
      sizes: ['S', 'M', 'L'],
      colors: ['olive', 'grey'],
      inStock: false,
    },
    {
      id: 4,
      name: 'Slim Fit Indigo Jeans',
      description: 'Stretch denim, mid rise, tapered leg.',
      price: 1400,
      category: 'jeans',
      sizes: ['30', '32', '34', '36'],
      colors: ['indigo'],
      inStock: true,
    },
    {
      id: 5,
      name: 'Straight Black Jeans',
      description: 'Washed black denim with a straight leg.',
      price: 1600,
      category: 'jeans',
      sizes: ['30', '32', '34'],
      colors: ['black'],
      inStock: true,
    },
    {
      id: 6,
      name: 'Relaxed Light Wash Jeans',
      description: 'Loose fit, 100% cotton rigid denim.',
      price: 1850,
      category: 'jeans',
      sizes: ['32', '34', '36'],
      colors: ['light blue'],
      inStock: false,
    },
    {
      id: 7,
      name: 'Bomber Jacket',
      description: 'Lightweight satin bomber with ribbed cuffs.',
      price: 2900,
      category: 'jackets',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['khaki', 'black'],
      inStock: true,
    },
    {
      id: 8,
      name: 'Denim Trucker Jacket',
      description: 'Classic trucker cut in washed denim.',
      price: 3200,
      category: 'jackets',
      sizes: ['M', 'L', 'XL'],
      colors: ['blue'],
      inStock: true,
    },
    {
      id: 9,
      name: 'Quilted Puffer Jacket',
      description: 'Water-resistant shell with recycled fill.',
      price: 4800,
      category: 'jackets',
      sizes: ['S', 'M', 'L'],
      colors: ['black', 'burgundy'],
      inStock: true,
    },
    {
      id: 10,
      name: 'Zip Hoodie',
      description: 'Brushed fleece hoodie with a full zip.',
      price: 1100,
      category: 'hoodies',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['grey', 'black'],
      inStock: true,
    },
  ];

  /** Next id to hand out. Ids are generated here, never by the client. */
  private nextId = this.products.length + 1;

  /**
   * Returns all products, narrowed by any filters that were provided.
   * Each filter is skipped when undefined, so they combine freely.
   */
  findAll(filters: ProductFilters = {}): Product[] {
    const { category, inStock, minPrice, maxPrice } = filters;

    return this.products.filter(
      (p) =>
        (category === undefined || this.sameCategory(p.category, category)) &&
        (inStock === undefined || p.inStock === inStock) &&
        (minPrice === undefined || p.price >= minPrice) &&
        (maxPrice === undefined || p.price <= maxPrice),
    );
  }

  /** Returns one product or throws NotFoundException (HTTP 404). */
  findOne(id: number): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }
    return product;
  }

  /** Returns products in a category. An unknown category is just an empty list. */
  findByCategory(category: string): Product[] {
    return this.products.filter((p) => this.sameCategory(p.category, category));
  }

  /** Creates a product with a server-generated id. */
  create(dto: CreateProductDto): Product {
    const product: Product = { id: this.nextId++, ...dto };
    this.products.push(product);
    return product;
  }

  /** Merges only the provided fields into the existing product. */
  update(id: number, dto: UpdateProductDto): Product {
    const existing = this.findOne(id); // throws 404 if missing
    const updated: Product = { ...existing, ...dto, id: existing.id };
    this.products = this.products.map((p) => (p.id === id ? updated : p));
    return updated;
  }

  /** Removes a product. Throws NotFoundException if it does not exist. */
  remove(id: number): void {
    this.findOne(id); // throws 404 if missing
    this.products = this.products.filter((p) => p.id !== id);
  }

  /** Case-insensitive category comparison, so "Jeans" matches "jeans". */
  private sameCategory(a: string, b: string): boolean {
    return a.toLowerCase() === b.toLowerCase();
  }
}
