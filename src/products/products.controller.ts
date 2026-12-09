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
import { AllowAnonymous, Roles } from '@thallesp/nestjs-better-auth';
import type { CreateProductDto } from './dto/create-product.dto.js';
import type { UpdateProductDto } from './dto/update-product.dto.js';
import type { Product } from './product.interface.js';
import { ProductBodyPipe } from './pipes/product-body.pipe.js';
import { ProductsService } from './products.service.js';

/** Routes only: read the request, call the service, return the result. */
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  /** GET /products?category=&inStock=&minPrice=&maxPrice= */
  @AllowAnonymous() // added: public
  @Get()
  findAll(
    @Query('category') category?: string,
    @Query('inStock', new ParseBoolPipe({ optional: true })) inStock?: boolean,
    @Query('minPrice', new ParseFloatPipe({ optional: true }))
    minPrice?: number,
    @Query('maxPrice', new ParseFloatPipe({ optional: true }))
    maxPrice?: number,
  ): Promise<Product[]> {
    return this.productsService.findAll({
      category,
      inStock,
      minPrice,
      maxPrice,
    });
  }

  /** Declared BEFORE ':id' so the order stays safe. */
  @AllowAnonymous() // added: public
  @Get('category/:category')
  findByCategory(@Param('category') category: string): Promise<Product[]> {
    return this.productsService.findByCategory(category);
  }

  @AllowAnonymous() // added: public
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Product> {
    return this.productsService.findOne(id);
  }

  @Roles(['admin']) // added: admin only
  @Post()
  @HttpCode(201)
  create(@Body(new ProductBodyPipe()) dto: CreateProductDto): Promise<Product> {
    return this.productsService.create(dto);
  }

  @Roles(['admin']) // added: admin only
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ProductBodyPipe(true)) dto: UpdateProductDto,
  ): Promise<Product> {
    return this.productsService.update(id, dto);
  }

  /** Must RETURN the promise, otherwise it answers 204 before the delete finishes. */
  @Roles(['admin']) // added: admin only
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.productsService.remove(id);
  }
}
