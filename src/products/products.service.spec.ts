import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from './products.service.js';

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductsService],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('is seeded with 8 to 10 products across 3+ categories', () => {
    const all = service.findAll();
    expect(all.length).toBeGreaterThanOrEqual(8);
    expect(all.length).toBeLessThanOrEqual(10);
    expect(new Set(all.map((p) => p.category)).size).toBeGreaterThanOrEqual(3);
  });

  it('combines filters with AND', () => {
    const result = service.findAll({
      category: 'jackets',
      inStock: true,
      maxPrice: 3000,
    });
    expect(result.map((p) => p.name)).toEqual(['Bomber Jacket']);
  });

  it('throws NotFoundException for an unknown id', () => {
    expect(() => service.findOne(999)).toThrow(NotFoundException);
  });

  it('returns an empty array for an empty category', () => {
    expect(service.findByCategory('hats')).toEqual([]);
  });

  it('update changes only the fields sent', () => {
    const before = service.findOne(1);
    const after = service.update(1, { price: 1 });
    expect(after).toEqual({ ...before, price: 1 });
  });

  it('remove deletes the product', () => {
    service.remove(1);
    expect(() => service.findOne(1)).toThrow(NotFoundException);
  });
});
