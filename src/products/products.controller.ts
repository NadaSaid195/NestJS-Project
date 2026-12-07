import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseBoolPipe,
  ParseFloatPipe,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import type { CreateProductDto } from './dto/create-product.dto.js';
import type { UpdateProductDto } from './dto/update-product.dto.js';
import type { Product } from './product.interface.js';
import { ProductBodyPipe } from './pipes/product-body.pipe.js';
import { ProductsService } from './products.service.js';

/**
 * Routes only: read the request (params, query, body), call the service,
 * return the result. No data logic lives here.
 */
@Controller('products')
export class ProductsController {
  /**
   * Dependency injection: we only DECLARE that we need a ProductsService.
   * Nest sees the constructor parameter type, finds the provider registered
   * in ProductsModule, and passes in its single shared instance.
   */
  constructor(private readonly productsService: ProductsService) {}

  /**
   * GET /products?category=&inStock=&minPrice=&maxPrice=
   * Query values arrive as strings; the pipes convert them. `optional: true`
   * lets a pipe pass `undefined` through when the param is absent.
   */
  @Get()
  findAll(
    @Query('category') category?: string,
    @Query('inStock', new ParseBoolPipe({ optional: true })) inStock?: boolean,
    @Query('minPrice', new ParseFloatPipe({ optional: true }))
    minPrice?: number,
    @Query('maxPrice', new ParseFloatPipe({ optional: true }))
    maxPrice?: number,
  ): Product[] {
    return this.productsService.findAll({
      category,
      inStock,
      minPrice,
      maxPrice,
    });
  }

  /**
   * GET /products/category/:category
   * Declared BEFORE ':id' on purpose. See README: route ordering.
   */
  @Get('category/:category')
  findByCategory(@Param('category') category: string): Product[] {
    return this.productsService.findByCategory(category);
  }

  /** GET /products/:id  (ParseIntPipe turns "abc" into a 400) */
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Product {
    return this.productsService.findOne(id);
  }

  /** POST /products  (body validated by ProductBodyPipe, replies 201) */
  @Post()
  @HttpCode(201)
  create(@Body(new ProductBodyPipe()) dto: CreateProductDto): Product {
    return this.productsService.create(dto);
  }

  /** PATCH /products/:id  (route param + partial body) */
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ProductBodyPipe(true)) dto: UpdateProductDto,
  ): Product {
    return this.productsService.update(id, dto);
  }

  /** DELETE /products/:id  (replies 204 No Content, empty body) */
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.productsService.remove(id);
  }
}
