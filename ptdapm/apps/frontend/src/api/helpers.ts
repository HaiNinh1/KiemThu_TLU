import type { ZodType } from "zod";

/**
 * Parse raw form/UI data through a Zod schema before sending it to the API.
 * This ensures the value matches the schema's output type (what the backend expects)
 * while providing runtime validation at the boundary.
 */
export function toApi<T>(schema: ZodType<T>, raw: unknown): T {
  return schema.parse(raw);
}
