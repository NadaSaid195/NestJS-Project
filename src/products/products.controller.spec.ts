import { Test, TestingModule } from '@nestjs/testing';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';

describe('ProductsController', () => {
  let controller: ProductsController;

  beforeEach(async () => {
    // The testing module needs the same provider ProductsModule registers,
    // otherwise Nest cannot satisfy the controller's constructor.
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [ProductsService],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('delegates category listing to the service', () => {
    const jeans = controller.findByCategory('jeans');
    expect(jeans.length).toBeGreaterThan(0);
    expect(jeans.every((p) => p.category === 'jeans')).toBe(true);
  });
});
