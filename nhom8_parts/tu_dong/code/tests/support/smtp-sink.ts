// Hộp thư giả (SMTP sink) thay cho dịch vụ gửi thư thật: nhận mọi thư hệ thống gửi tới
// SMTP_HOST:SMTP_PORT của ptdapm/.env (localhost:587) và giữ trong bộ nhớ để ca kiểm thử đọc.
// Dừng hộp thư = "tắt dịch vụ gửi thư" (tiền đề của TC_UC1.5_12).
import net from "node:net";

export type Mail = { from: string; to: string[]; data: string };

export class SmtpSink {
  readonly mails: Mail[] = [];
  private server: net.Server | null = null;

  readonly port: number;

  constructor(port = Number(process.env.SMTP_PORT ?? 587)) {
    this.port = port;
  }

  async start() {
    if (this.server) return;
    this.server = net.createServer((socket) => this.handle(socket));
    await new Promise<void>((resolve, reject) => {
      this.server!.once("error", reject);
      this.server!.listen(this.port, () => resolve());
    });
  }

  async stop() {
    const server = this.server;
    this.server = null;
    if (server) await new Promise<void>((resolve) => server.close(() => resolve()));
  }

  /** Thư gửi tới địa chỉ `to` (không phân biệt hoa/thường). */
  mailsTo(to: string) {
    return this.mails.filter((m) => m.to.some((t) => t.toLowerCase() === to.toLowerCase()));
  }

  private handle(socket: net.Socket) {
    let buffer = "";
    let inData = false;
    let current: Mail = { from: "", to: [], data: "" };
    const reply = (line: string) => socket.write(`${line}\r\n`);
    reply("220 nhom8-smtp-sink ESMTP");
    socket.on("data", (chunk) => {
      buffer += chunk.toString("utf8");
      while (true) {
        if (inData) {
          const end = buffer.indexOf("\r\n.\r\n");
          if (end < 0) return;
          current.data = buffer.slice(0, end);
          buffer = buffer.slice(end + 5);
          inData = false;
          this.mails.push(current);
          current = { from: "", to: [], data: "" };
          reply("250 OK queued");
          continue;
        }
        const nl = buffer.indexOf("\r\n");
        if (nl < 0) return;
        const line = buffer.slice(0, nl);
        buffer = buffer.slice(nl + 2);
        const cmd = line.slice(0, 4).toUpperCase();
        if (cmd === "EHLO" || cmd === "HELO") reply("250 nhom8-smtp-sink");
        else if (cmd === "MAIL") {
          current.from = line.replace(/^MAIL FROM:\s*/i, "").replace(/[<>]/g, "");
          reply("250 OK");
        } else if (cmd === "RCPT") {
          current.to.push(line.replace(/^RCPT TO:\s*/i, "").replace(/[<>]/g, "").trim());
          reply("250 OK");
        } else if (cmd === "DATA") {
          inData = true;
          reply("354 End data with <CR><LF>.<CR><LF>");
        } else if (cmd === "QUIT") {
          reply("221 Bye");
          socket.end();
          return;
        } else reply("250 OK");
      }
    });
    socket.on("error", () => {});
  }
}

/** Giải mã nội dung thư (quoted-printable / base64) đủ để tìm chuỗi văn bản. */
export function decodeMail(raw: string) {
  const qp = raw.replace(/=\r\n/g, "").replace(/=([0-9A-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
  const b64 = [...raw.matchAll(/\r\n\r\n([A-Za-z0-9+/=\r\n]{40,})/g)]
    .map((m) => Buffer.from(m[1]!.replace(/\r\n/g, ""), "base64").toString("utf8"))
    .join("\n");
  return Buffer.from(qp, "latin1").toString("utf8") + "\n" + b64;
}
