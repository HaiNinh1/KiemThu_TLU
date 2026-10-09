import multer from "multer";

/**
 * Parses multipart/form-data uploads and keeps the file in memory (req.file.buffer).
 * Usage: router.post("/upload", requireAuth, upload.single("file"), handler)
 * Size limits are checked by the services, which return friendly error messages.
 */
export const upload = multer({ storage: multer.memoryStorage() });

/**
 * Converts a multer file into a Web `File`, which is what the services expect.
 * Browsers send non-ASCII filenames as UTF-8 but multer reads them as latin1, so we fix that here.
 */
export function toWebFile(file: Express.Multer.File): File {
  const name = Buffer.from(file.originalname, "latin1").toString("utf8");
  return new File([file.buffer], name, { type: file.mimetype });
}
