import { z } from 'zod';

/** Database ids arrive as numbers or strings. The app always uses strings. */
export const zId = z.union([z.string(), z.number()]).transform(String);

/** PostgreSQL decimals arrive as strings, and optional ones as null. */
export const zAmount = z
  .union([z.number(), z.string()])
  .nullish()
  .transform((v) => Number(v ?? 0) || 0);

export const zText = z
  .string()
  .nullish()
  .transform((v) => v ?? '');

export const zFlag = z
  .union([z.boolean(), z.number()])
  .nullish()
  .transform(Boolean);
