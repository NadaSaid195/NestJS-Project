import { Test } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';

describe('ProductsController', () => {
  // The controller only needs *a* ProductsService, so we give it a fake one.
  const service = { findByCategory: vi.fn() };
  let controller: ProductsController;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [{ provide: ProductsService, useValue: service }],
    }).compile();
    controller = moduleRef.get(ProductsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('delegates category listing to the service', async () => {
    service.findByCategory.mockResolvedValue([]);
    await expect(controller.findByCategory('jeans')).resolves.toEqual([]);
    expect(service.findByCategory).toHaveBeenCalledWith('jeans');
  });
});
