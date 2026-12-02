// Dịch vụ gửi thư (UC 1.5 – RB6). Khi kiểm thử đơn vị, module này được thay bằng stub (vi.mock).
function notConnected(): never {
  throw new Error("Chưa kết nối dịch vụ gửi thư");
}

export const mailer = {
  /** Trả về `true` nếu gửi được email mật khẩu tạm thời, `false` nếu dịch vụ gửi thư lỗi. */
  sendTempPassword: async (email: string, tempPassword: string): Promise<boolean> => notConnected(),
};
