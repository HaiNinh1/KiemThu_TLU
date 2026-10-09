import { existsSync } from "node:fs";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { env } from "@hrms/env";
import { eq } from "drizzle-orm";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { db } from "../../db";
import { employeeDegrees, employees, files } from "../../db/schema";
import { authUsers } from "../../db/schema/auth";
import { app, extractCookies, signIn } from "../../test/helpers";

let tempDir: string;
let originalUploadDir: string;
const createdFileIds: string[] = [];

beforeAll(async () => {
  tempDir = await mkdtemp(path.join(tmpdir(), "files-test-"));
  originalUploadDir = env.UPLOAD_DIR;
  (env as Record<string, unknown>).UPLOAD_DIR = tempDir;
});

afterAll(async () => {
  for (const id of createdFileIds) {
    await db.delete(files).where(eq(files.id, id));
  }
  (env as Record<string, unknown>).UPLOAD_DIR = originalUploadDir;
  await rm(tempDir, { recursive: true, force: true });
});

function createTestPdf(sizeBytes = 1024): File {
  const buffer = new Uint8Array(sizeBytes);
  buffer[0] = 0x25; // %
  buffer[1] = 0x50; // P
  buffer[2] = 0x44; // D
  buffer[3] = 0x46; // F
  return new File([buffer], "test-document.pdf", { type: "application/pdf" });
}

async function uploadAs(username: string, password: string, file: File) {
  const signInRes = await signIn(username, password);
  const cookies = extractCookies(signInRes);
  return request(app)
    .post("/api/files/upload")
    .set("Cookie", cookies)
    .attach("file", Buffer.from(await file.arrayBuffer()), {
      filename: file.name,
      contentType: file.type,
    });
}

async function downloadAs(username: string, password: string, fileId: string) {
  const signInRes = await signIn(username, password);
  const cookies = extractCookies(signInRes);
  // responseType("blob") makes supertest put the raw file bytes in res.body (a Buffer)
  return request(app).get(`/api/files/${fileId}`).set("Cookie", cookies).responseType("blob");
}

describe("POST /api/files/upload — Success", () => {
  test("TCCB uploads valid PDF with metadata successfully", async () => {
    const file = createTestPdf();
    const res = await uploadAs("tccb_user", "tccb1234", file);
    expect(res.status).toBe(200);

    const body = res.body;
    expect(body.data).toBeDefined();
    expect(body.data.id).toBeTypeOf("string");
    expect(body.data.originalName).toBe("test-document.pdf");
    expect(body.data.mimeType).toBe("application/pdf");
    expect(body.data.byteSize).toBe(1024);
    expect(body.data.sha256).toBeTypeOf("string");
    expect(body.data.sha256.length).toBe(64);

    createdFileIds.push(body.data.id);

    const storagePath = body.data.storagePath;
    expect(existsSync(storagePath)).toBe(true);
  });

  test("TCCB uploads valid PDF successfully", async () => {
    const file = createTestPdf();
    const res = await uploadAs("tccb_user", "tccb1234", file);
    expect(res.status).toBe(200);

    const body = res.body;
    expect(body.data).toBeDefined();
    expect(body.data.id).toBeTypeOf("string");
    createdFileIds.push(body.data.id);
  });
});

describe("POST /api/files/upload — Auth / Role", () => {
  test("unauthenticated upload returns 401", async () => {
    const res = await request(app)
      .post("/api/files/upload")
      .attach("file", Buffer.from("%PDF"), { filename: "a.pdf", contentType: "application/pdf" });
    expect(res.status).toBe(401);
  });

  test("EMPLOYEE role upload returns 403", async () => {
    const file = createTestPdf();
    const res = await uploadAs("employee_user", "employee1234", file);
    expect(res.status).toBe(403);
  });

  test("TCKT role upload returns 403", async () => {
    const file = createTestPdf();
    const res = await uploadAs("tckt_user", "tckt1234", file);
    expect(res.status).toBe(403);
  });
});

describe("POST /api/files/upload — Validation", () => {
  test("wrong MIME type returns 400", async () => {
    const file = new File(["hello world"], "readme.txt", { type: "text/plain" });
    const res = await uploadAs("tccb_user", "tccb1234", file);
    expect(res.status).toBe(400);
  });

  test("file too large returns 400", async () => {
    const largeBuffer = new Uint8Array(11 * 1024 * 1024);
    const file = new File([largeBuffer], "huge.pdf", { type: "application/pdf" });
    const res = await uploadAs("tccb_user", "tccb1234", file);
    expect(res.status).toBe(400);
  });

  test("empty file (0 bytes) returns 400", async () => {
    const file = new File([], "empty.pdf", { type: "application/pdf" });
    const res = await uploadAs("tccb_user", "tccb1234", file);
    expect(res.status).toBe(400);
  });
});

describe("GET /api/files/:id — Download Success", () => {
  test("download uploaded file returns binary with correct headers", async () => {
    const testFile = createTestPdf(512);
    const uploadRes = await uploadAs("tccb_user", "tccb1234", testFile);
    expect(uploadRes.status).toBe(200);
    const uploadBody = uploadRes.body;
    createdFileIds.push(uploadBody.data.id);

    const downloadRes = await downloadAs("tccb_user", "tccb1234", uploadBody.data.id);
    expect(downloadRes.status).toBe(200);
    expect(downloadRes.headers["content-type"]).toBe("application/pdf");
    expect(downloadRes.headers["content-disposition"]).toContain("test-document.pdf");
    expect(downloadRes.headers["content-length"]).toBe("512");

    expect((downloadRes.body as Buffer).length).toBe(512);
  });

  test("legacy PDF without mimeType still opens inline", async () => {
    const fileBuffer = new Uint8Array(384);
    fileBuffer[0] = 0x25;
    fileBuffer[1] = 0x50;
    fileBuffer[2] = 0x44;
    fileBuffer[3] = 0x46;

    const filePath = path.join(tempDir, `legacy-inline-${Date.now()}.pdf`);
    await writeFile(filePath, fileBuffer);

    const [inserted] = await db
      .insert(files)
      .values({
        storagePath: filePath,
        originalName: "legacy-inline.pdf",
        mimeType: null,
        byteSize: fileBuffer.byteLength,
      })
      .returning();

    expect(inserted).toBeDefined();
    if (!inserted) {
      throw new Error("Failed to create legacy PDF record for test");
    }

    createdFileIds.push(inserted.id);

    const downloadRes = await downloadAs("tccb_user", "tccb1234", inserted.id);
    expect(downloadRes.status).toBe(200);
    expect(downloadRes.headers["content-type"]).toBe("application/pdf");
    expect(downloadRes.headers["content-disposition"]).toContain("inline;");
    expect(downloadRes.headers["content-disposition"]).toContain("legacy-inline.pdf");
  });

  test("TCCB can download file uploaded by another user", async () => {
    const testFile = createTestPdf(256);
    const uploadRes = await uploadAs("tccb_user", "tccb1234", testFile);
    expect(uploadRes.status).toBe(200);
    const uploadBody = uploadRes.body;
    createdFileIds.push(uploadBody.data.id);

    const downloadRes = await downloadAs("tccb_user", "tccb1234", uploadBody.data.id);
    expect(downloadRes.status).toBe(200);
  });

  test("TCKT can download file uploaded by another user", async () => {
    const testFile = createTestPdf(256);
    const uploadRes = await uploadAs("tccb_user", "tccb1234", testFile);
    expect(uploadRes.status).toBe(200);
    const uploadBody = uploadRes.body;
    createdFileIds.push(uploadBody.data.id);

    const downloadRes = await downloadAs("tckt_user", "tckt1234", uploadBody.data.id);
    expect(downloadRes.status).toBe(200);
  });
});

describe("GET /api/files/:id — Access Control", () => {
  test("EMPLOYEE cannot download file uploaded by another user", async () => {
    const testFile = createTestPdf(256);
    const uploadRes = await uploadAs("tccb_user", "tccb1234", testFile);
    expect(uploadRes.status).toBe(200);
    const uploadBody = uploadRes.body;
    createdFileIds.push(uploadBody.data.id);

    const downloadRes = await downloadAs("employee_user", "employee1234", uploadBody.data.id);
    expect(downloadRes.status).toBe(403);
  });

  test("EMPLOYEE can download a file attached to their own employee record", async () => {
    // employee_user may be linked by employeeId or only by email (same rule as GET /me).
    const [account] = await db
      .select({ employeeId: authUsers.employeeId, email: authUsers.email })
      .from(authUsers)
      .where(eq(authUsers.username, "employee_user"));
    const [byEmail] = await db
      .select({ id: employees.id })
      .from(employees)
      .where(eq(employees.email, account?.email ?? ""));
    const owner = { employeeId: account?.employeeId ?? byEmail?.id };
    expect(owner.employeeId).toBeTruthy();

    const uploadRes = await uploadAs("tccb_user", "tccb1234", createTestPdf(256));
    expect(uploadRes.status).toBe(200);
    const fileId = uploadRes.body.data.id as string;
    createdFileIds.push(fileId);

    const [degree] = await db
      .insert(employeeDegrees)
      .values({
        employeeId: owner?.employeeId as string,
        degreeName: "Own degree",
        school: "TLU",
        degreeFileId: fileId,
      })
      .returning({ id: employeeDegrees.id });
    try {
      const downloadRes = await downloadAs("employee_user", "employee1234", fileId);
      expect(downloadRes.status).toBe(200);
    } finally {
      await db.delete(employeeDegrees).where(eq(employeeDegrees.id, degree?.id as string));
    }
  });

  test("ADMIN cannot download file uploaded by another user", async () => {
    const testFile = createTestPdf(256);
    const uploadRes = await uploadAs("tccb_user", "tccb1234", testFile);
    expect(uploadRes.status).toBe(200);
    const uploadBody = uploadRes.body;
    createdFileIds.push(uploadBody.data.id);

    const downloadRes = await downloadAs("admin", "admin123", uploadBody.data.id);
    expect(downloadRes.status).toBe(403);
  });
});

describe("GET /api/files/:id — Errors", () => {
  test("unauthenticated download returns 401", async () => {
    const res = await request(app).get("/api/files/00000000-0000-0000-0000-000000000000");
    expect(res.status).toBe(401);
  });

  test("non-existent file returns 404", async () => {
    const res = await downloadAs("admin", "admin123", "00000000-0000-0000-0000-000000000000");
    expect(res.status).toBe(404);
  });
});
