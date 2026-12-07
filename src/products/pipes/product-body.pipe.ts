import { BadRequestException, PipeTransform } from '@nestjs/common';
import type { CreateProductDto } from '../dto/create-product.dto.js';
import type { UpdateProductDto } from '../dto/update-product.dto.js';

/** One runtime check per product field, plus the text used in error messages. */
interface FieldRule {
  expected: string;
  isValid: (value: unknown) => boolean;
}

const isString = (v: unknown): v is string => typeof v === 'string';
const isStringArray = (v: unknown): boolean =>
  Array.isArray(v) && v.every(isString);

const FIELD_RULES: Record<keyof CreateProductDto, FieldRule> = {
  name: {
    expected: 'a non-empty string',
    isValid: (v) => isString(v) && v.trim() !== '',
  },
  description: { expected: 'a string', isValid: isString },
  price: {
    expected: 'a number >= 0',
    isValid: (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0,
  },
  category: {
    expected: 'a non-empty string',
    isValid: (v) => isString(v) && v.trim() !== '',
  },
  sizes: { expected: 'an array of strings', isValid: isStringArray },
  colors: { expected: 'an array of strings', isValid: isStringArray },
  inStock: { expected: 'a boolean', isValid: (v) => typeof v === 'boolean' },
};

/**
 * Validates and cleans a request body before it reaches the handler.
 * TypeScript types vanish at runtime, so this is what actually rejects bad
 * JSON with a 400.
 *  - new ProductBodyPipe()      -> POST: every field is required
 *  - new ProductBodyPipe(true)  -> PATCH: fields are optional, but any field
 *                                  that is present must still be valid
 * Unknown keys (including `id`) are dropped, so clients cannot set them.
 */
export class ProductBodyPipe implements PipeTransform<
  unknown,
  CreateProductDto | UpdateProductDto
> {
  constructor(private readonly partial = false) {} // "every field required" (POST)

  transform(value: unknown): CreateProductDto | UpdateProductDto {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
      throw new BadRequestException('Request body must be a JSON object');
    }

    const body = value as Record<string, unknown>;
    const clean: Record<string, unknown> = {};
    const errors: string[] = [];

    for (const [field, rule] of Object.entries(FIELD_RULES)) {
      const fieldValue = body[field];
      if (fieldValue === undefined) {
        // case A: field not sent
        if (!this.partial) errors.push(`${field} is required`);
      } else if (rule.isValid(fieldValue)) {
        // case B: sent and valid
        clean[field] = fieldValue;
      } else {
        // case C: sent but wrong
        errors.push(`${field} must be ${rule.expected}`);
      }
    }

    if (errors.length > 0) throw new BadRequestException(errors);
    return clean as UpdateProductDto;
  }
}
