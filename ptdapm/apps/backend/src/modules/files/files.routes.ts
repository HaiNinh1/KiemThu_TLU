import { EMPLOYEE_PROFILE_VIEW_ROLES } from "@hrms/shared";
import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../common/middleware/auth";
import { requireRole } from "../../common/middleware/require-role";
import { toWebFile, upload } from "../../common/middleware/upload";
import { validate } from "../../common/middleware/validate";
import { BadRequestError, ForbiddenError } from "../../common/utils/errors";
import { resolveOwnEmployeeId } from "../employees/employee-access";
import * as fileService from "./files.service";

function asciiSafe(filename: string): string {
  return filename.replace(/[^\x20-\x7E]/g, "_");
}

const INLINE_MIME_TYPES = new Set(["application/pdf", "image/jpeg", "image/png"]);
const INLINE_EXTENSIONS = new Set([".pdf", ".jpg", ".jpeg", ".png"]);

function getExtension(filename: string): string {
  const lastDot = filename.lastIndexOf(".");
  if (lastDot === -1) return "";
  return filename.slice(lastDot).toLowerCase();
}

function inferMimeType(originalName: string, mimeType: string | null): string {
  if (mimeType) {
    return mimeType;
  }

  const ext = getExtension(originalName);
  switch (ext) {
    case ".pdf":
      return "application/pdf";
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".png":
      return "image/png";
    case ".xls":
      return "application/vnd.ms-excel";
    case ".xlsx":
      return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
    default:
      return "application/octet-stream";
  }
}

// Mounted at /api/files
export const filesRouter = Router();

filesRouter.post(
  "/upload",
  requireAuth,
  requireRole("ADMIN", "TCCB"),
  upload.single("file"),
  async (req, res) => {
    if (!req.file) throw new BadRequestError("File không được để trống");
    const data = await fileService.uploadFile(toWebFile(req.file), req.user.id);
    res.json({ data });
  },
);

filesRouter.get(
  "/:id",
  requireAuth,
  validate({ params: z.object({ id: z.string().uuid() }) }),
  async (req, res) => {
    const { user } = req;
    const { fileRecord, fileContent } = await fileService.getFileById(req.params.id);

    // HR roles can download any file; everyone else only their own uploads
    // or files attached to their own employee record (portrait, degrees, certificates...).
    if (
      !EMPLOYEE_PROFILE_VIEW_ROLES.includes(user.role) &&
      fileRecord.uploadedByUserId !== user.id
    ) {
      const ownEmployeeId = await resolveOwnEmployeeId(user);
      const ownsViaProfile =
        !!ownEmployeeId && (await fileService.isFileOfEmployee(fileRecord.id, ownEmployeeId));
      if (!ownsViaProfile) throw new ForbiddenError("Không có quyền tải file này");
    }

    const encoded = encodeURIComponent(fileRecord.originalName);
    const contentType = inferMimeType(fileRecord.originalName, fileRecord.mimeType);
    const extension = getExtension(fileRecord.originalName);
    const disposition =
      INLINE_MIME_TYPES.has(contentType) || INLINE_EXTENSIONS.has(extension)
        ? "inline"
        : "attachment";
    res.set({
      "Content-Type": contentType,
      "Content-Disposition": `${disposition}; filename="${asciiSafe(fileRecord.originalName)}"; filename*=UTF-8''${encoded}`,
      "Content-Length": String(fileRecord.byteSize),
    });
    res.send(fileContent);
  },
);
