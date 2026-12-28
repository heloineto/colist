import { createDto } from '@/common/application/dtos/zod-dto';
import { UnitSchema } from '@/item/domain/unit';
import { z } from 'zod';

export const CreateItemSchema = z.strictObject({
  /** Client-generated, makes offline retries idempotent. */
  clientId: z.uuid().optional(),
  name: z.string().trim().min(1).max(200),
  amount: z.int().min(0).max(1_000_000).default(1),
  unit: UnitSchema.nullable().default(null),
  categoryId: z.int().positive().nullable().default(null),
  details: z.string().trim().max(2000).nullable().default(null),
});

export class CreateItemDto extends createDto(CreateItemSchema) {}
