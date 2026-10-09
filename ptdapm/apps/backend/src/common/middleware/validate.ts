import type { NextFunction, Request, RequestHandler, Response } from "express";
import type { z } from "zod";

type Schemas<P, B, Q> = {
  params?: P;
  body?: B;
  query?: Q;
};

// What a request looks like after validation: params/body/query have the parsed (typed) values.
type Output<T, Fallback> = T extends z.ZodType ? z.output<T> : Fallback;
type ValidatedHandler<P, B, Q> = RequestHandler<
  Output<P, Record<string, string>>,
  unknown,
  Output<B, unknown>,
  // Intersect with Express's default query type so it still fits the other handlers on the route.
  Request["query"] & Output<Q, unknown>
>;

/**
 * Checks req.params / req.body / req.query against Zod schemas.
 * - On success the parsed values replace the raw ones, so `z.coerce` / `.default()` take effect
 *   and handlers get typed values (`req.query.page` is a number, not a string).
 * - On failure Zod throws a ZodError, and the error handler turns it into a 400 field error.
 *
 * Example: router.get("/", requireAuth, validate({ query: paginationSchema }), handler)
 */
export function validate<
  P extends z.ZodType | undefined = undefined,
  B extends z.ZodType | undefined = undefined,
  Q extends z.ZodType | undefined = undefined,
>(schemas: Schemas<P, B, Q>): ValidatedHandler<P, B, Q> {
  const middleware = (req: Request, _res: Response, next: NextFunction) => {
    if (schemas.params) {
      req.params = schemas.params.parse(req.params) as Request["params"];
    }
    if (schemas.body) {
      req.body = schemas.body.parse(req.body);
    }
    if (schemas.query) {
      // In Express 5 `req.query` is a read-only getter, so we shadow it with the parsed value.
      Object.defineProperty(req, "query", {
        value: schemas.query.parse(req.query),
        writable: true,
        configurable: true,
        enumerable: true,
      });
    }
    next();
  };
  // The cast only changes the TypeScript type, so the next handler sees typed req.params/body/query.
  return middleware as unknown as ValidatedHandler<P, B, Q>;
}
