import type { FieldErrorResponse, ToastErrorResponse } from "@hrms/shared";
import type { NextFunction, Request, Response } from "express";
import { MulterError } from "multer";
import { ZodError } from "zod";
import { AppError, FieldValidationError } from "../utils/errors";

// Every error response has one of two shapes:
//   { type: "toast", error }          → frontend shows a toast
//   { type: "field", error, fields }  → frontend marks form fields as invalid

function sendToastError(res: Response, statusCode: number, error: string) {
  const body: ToastErrorResponse = { type: "toast", error };
  res.status(statusCode).json(body);
}

function sendFieldError(
  res: Response,
  statusCode: number,
  error: string,
  fields: Record<string, string>,
) {
  const body: FieldErrorResponse = { type: "field", error, fields };
  res.status(statusCode).json(body);
}

/** Turns Zod issues into { "fieldName": "message" }, keeping the first message per field. */
function zodFieldErrors(error: ZodError): Record<string, string> {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    const fieldName = issue.path.join(".");
    if (fieldName && !fields[fieldName]) {
      fields[fieldName] = issue.message;
    }
  }
  return fields;
}

function isPostgresError(error: unknown): error is { code: string; detail?: string } {
  return (
    error !== null &&
    typeof error === "object" &&
    "code" in error &&
    typeof (error as { code: unknown }).code === "string"
  );
}

/** Errors thrown by express.json() (body-parser), e.g. invalid JSON. */
function isBodyParserError(error: unknown): error is { type: string; status: number } {
  return (
    error !== null &&
    typeof error === "object" &&
    "type" in error &&
    "status" in error &&
    typeof (error as { status: unknown }).status === "number"
  );
}

/** Runs when no route matched the request. */
export function notFoundHandler(_req: Request, res: Response) {
  sendToastError(res, 404, "Không tìm thấy route");
}

/**
 * Global error handler. Express calls it for anything a route throws
 * (Express 5 also catches rejected promises from async handlers).
 * Express knows this is an error handler because it takes 4 arguments.
 */
export function errorHandler(error: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (error instanceof FieldValidationError) {
    const fields = Object.fromEntries(
      Object.entries(error.fields).filter(
        (entry): entry is [string, string] => entry[1] !== undefined,
      ),
    );
    return sendFieldError(res, error.statusCode, error.message, fields);
  }
  if (error instanceof AppError) {
    return sendToastError(res, error.statusCode, error.message);
  }
  if (error instanceof ZodError) {
    const fields = zodFieldErrors(error);
    if (Object.keys(fields).length > 0) {
      return sendFieldError(res, 400, "Dữ liệu không hợp lệ", fields);
    }
    return sendToastError(res, 400, error.issues[0]?.message ?? "Dữ liệu không hợp lệ");
  }
  if (error instanceof MulterError) {
    return sendToastError(res, 400, "Dữ liệu gửi lên không hợp lệ");
  }
  if (isBodyParserError(error)) {
    if (error.type === "entity.parse.failed") {
      return sendToastError(res, 400, "Dữ liệu gửi lên không hợp lệ");
    }
    return sendToastError(res, error.status, "Dữ liệu gửi lên không hợp lệ");
  }
  if (isPostgresError(error)) {
    if (error.code === "23505") {
      return sendToastError(res, 409, "Dữ liệu đã tồn tại");
    }
    if (error.code === "23503") {
      return sendToastError(res, 409, "Không thể xoá vì dữ liệu đang được tham chiếu");
    }
    if (error.code === "23502") {
      return sendToastError(res, 400, "Thiếu dữ liệu bắt buộc");
    }
  }
  console.error("Unhandled error:", error);
  return sendToastError(res, 500, "Lỗi hệ thống");
}
