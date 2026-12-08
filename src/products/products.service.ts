import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateProductDto } from './dto/create-product.dto.js';
import type { ProductFilters } from './dto/product-filters.dto.js';
import type { UpdateProductDto } from './dto/update-product.dto.js';
import type { Product } from './product.interface.js';

/** All data access lives here. Prisma replaces the old in-memory array. */
@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  /** Optional, combinable filters. In Prisma, `undefined` means "skip this condition". */
  findAll(filters: ProductFilters = {}): Promise<Product[]> {
    const { category, inStock, minPrice, maxPrice } = filters;
    return this.prisma.product.findMany({
      where: {
        category:
          category === undefined
            ? undefined
            : { equals: category, mode: 'insensitive' },
        inStock,
        price: { gte: minPrice, lte: maxPrice },
      },
      orderBy: { id: 'asc' },
    });
  }

  /** One product, or NotFoundException (404). */
  async findOne(id: number): Promise<Product> {
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }
    return product;
  }

  /** An unknown category simply gives an empty array. */
  findByCategory(category: string): Promise<Product[]> {
    return this.findAll({ category });
  }

  create(dto: CreateProductDto): Promise<Product> {
    return this.prisma.product.create({ data: dto });
  }

  /** The body pipe keeps only the fields that were sent, so only those change. */
  async update(id: number, dto: UpdateProductDto): Promise<Product> {
    await this.findOne(id); // 404 if missing
    return this.prisma.product.update({ where: { id }, data: dto });
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id); // 404 if missing
    await this.prisma.product.delete({ where: { id } });
  }
}
