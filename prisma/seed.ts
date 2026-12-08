import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL as string,
  }),
});

const products = [
  {
    name: 'Classic Cotton Tee',
    description: 'Heavyweight 220gsm crew neck t-shirt.',
    price: 450,
    category: 't-shirts',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['white', 'black', 'navy'],
    inStock: true,
  },
  {
    name: 'Oversized Graphic Tee',
    description: 'Boxy fit tee with a screen-printed back graphic.',
    price: 650,
    category: 't-shirts',
    sizes: ['M', 'L', 'XL'],
    colors: ['black', 'sand'],
    inStock: true,
  },
  {
    name: 'Pocket Henley Tee',
    description: 'Soft slub cotton henley with a chest pocket.',
    price: 520,
    category: 't-shirts',
    sizes: ['S', 'M', 'L'],
    colors: ['olive', 'grey'],
    inStock: false,
  },
  {
    name: 'Slim Fit Indigo Jeans',
    description: 'Stretch denim, mid rise, tapered leg.',
    price: 1400,
    category: 'jeans',
    sizes: ['30', '32', '34', '36'],
    colors: ['indigo'],
    inStock: true,
  },
  {
    name: 'Straight Black Jeans',
    description: 'Washed black denim with a straight leg.',
    price: 1600,
    category: 'jeans',
    sizes: ['30', '32', '34'],
    colors: ['black'],
    inStock: true,
  },
  {
    name: 'Relaxed Light Wash Jeans',
    description: 'Loose fit, 100% cotton rigid denim.',
    price: 1850,
    category: 'jeans',
    sizes: ['32', '34', '36'],
    colors: ['light blue'],
    inStock: false,
  },
  {
    name: 'Bomber Jacket',
    description: 'Lightweight satin bomber with ribbed cuffs.',
    price: 2900,
    category: 'jackets',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['khaki', 'black'],
    inStock: true,
  },
  {
    name: 'Denim Trucker Jacket',
    description: 'Classic trucker cut in washed denim.',
    price: 3200,
    category: 'jackets',
    sizes: ['M', 'L', 'XL'],
    colors: ['blue'],
    inStock: true,
  },
  {
    name: 'Quilted Puffer Jacket',
    description: 'Water-resistant shell with recycled fill.',
    price: 4800,
    category: 'jackets',
    sizes: ['S', 'M', 'L'],
    colors: ['black', 'burgundy'],
    inStock: true,
  },
  {
    name: 'Zip Hoodie',
    description: 'Brushed fleece hoodie with a full zip.',
    price: 1100,
    category: 'hoodies',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['grey', 'black'],
    inStock: true,
  },
];

async function main() {
  // RESTART IDENTITY makes ids start at 1 again, same as yesterday
  await prisma.$executeRawUnsafe('TRUNCATE TABLE "Product" RESTART IDENTITY');
  await prisma.product.createMany({ data: products });
}

main().finally(() => prisma.$disconnect());
