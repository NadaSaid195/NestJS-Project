import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { ProductsService } from './products.service.js';

const sample = {
  id: 1,
  name: 'Classic Cotton Tee',
  description: 'Heavyweight crew neck t-shirt.',
  price: 450,
  category: 't-shirts',
  sizes: ['M'],
  colors: ['black'],
  inStock: true,
};

describe('ProductsService', () => {
  // A fake PrismaService: each method is a mock we control per test.
  const prisma = {
    product: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
  };
  let service: ProductsService;

  beforeEach(async () => {
    vi.resetAllMocks();
    const moduleRef = await Test.createTestingModule({
      providers: [
        ProductsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();
    service = moduleRef.get(ProductsService);
  });

  it('findOne returns the product when it exists', async () => {
    prisma.product.findUnique.mockResolvedValue(sample);
    await expect(service.findOne(1)).resolves.toEqual(sample);
  });

  it('findOne throws NotFoundException when Prisma finds nothing', async () => {
    prisma.product.findUnique.mockResolvedValue(null);
    await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
  });

  it('findAll builds one combined where clause from all filters', async () => {
    prisma.product.findMany.mockResolvedValue([]);
    await service.findAll({
      category: 'jackets',
      inStock: true,
      minPrice: 2000,
      maxPrice: 4000,
    });
    expect(prisma.product.findMany).toHaveBeenCalledWith({
      where: {
        category: { equals: 'jackets', mode: 'insensitive' },
        inStock: true,
        price: { gte: 2000, lte: 4000 },
      },
      orderBy: { id: 'asc' },
    });
  });

  it('findByCategory returns an empty array for an unknown category', async () => {
    prisma.product.findMany.mockResolvedValue([]);
    await expect(service.findByCategory('hats')).resolves.toEqual([]);
  });

  it('update sends only the fields provided', async () => {
    prisma.product.findUnique.mockResolvedValue(sample);
    prisma.product.update.mockResolvedValue({ ...sample, price: 1 });
    await service.update(1, { price: 1 });
    expect(prisma.product.update).toHaveBeenCalledWith({
      where: { id: 1 },
      data: { price: 1 },
    });
  });

  it('update on a missing product throws 404 and never writes', async () => {
    prisma.product.findUnique.mockResolvedValue(null);
    await expect(service.update(999, { price: 1 })).rejects.toThrow(
      NotFoundException,
    );
    expect(prisma.product.update).not.toHaveBeenCalled();
  });

  it('remove on a missing product throws 404 and never deletes', async () => {
    prisma.product.findUnique.mockResolvedValue(null);
    await expect(service.remove(999)).rejects.toThrow(NotFoundException);
    expect(prisma.product.delete).not.toHaveBeenCalled();
  });
});
