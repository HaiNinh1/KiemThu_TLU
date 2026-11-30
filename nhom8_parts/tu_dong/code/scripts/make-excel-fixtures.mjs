// Sinh các tệp Excel dùng cho UC 1.31 (luồng A1 – thêm hồ sơ từ Excel) vào tests/files/.
// Cột đúng như file mẫu của hệ thống. Dùng thư viện exceljs có sẵn trong ptdapm.
// Chạy: node scripts/make-excel-fixtures.mjs
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const ptdapm = process.env.PTDAPM_DIR ?? path.resolve(here, "../../../../ptdapm");
const ExcelJS = createRequire(path.join(ptdapm, "apps/backend/package.json"))("exceljs");
const dir = path.resolve(here, "../tests/files");

const H = ["Họ tên (*)", "Ngày sinh (*)", "Giới tính (*)", "Số CCCD/CMND (*)", "Số điện thoại (*)", "Email (*)",
  "Quê quán (*)", "Địa chỉ (*)", "Mã số thuế (*)", "Trình độ văn hóa (*)", "Học hàm/Học vị (*)"];
const row = (name, dob, cccd, email) =>
  [name, dob, "Nam", cccd, "0912345678", email, "Nam Định", "175 Tây Sơn, Đống Đa, Hà Nội", "", "12/12", "Thạc sĩ"];

async function save(file, headers, rows) {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Employees");
  ws.addRow(headers);
  for (const r of rows) ws.addRow(r);
  await wb.xlsx.writeFile(path.join(dir, file));
}

await save("ds_3_nhansu.xlsx", H, [
  row("Đào Văn Phú", "15/05/1985", "001086012301", "phu.dv@tlu.edu.vn"),
  row("Hà Thị Quyên", "20/06/1986", "001086012302", "quyen.ht@tlu.edu.vn"),
  row("Tống Văn Sang", "25/07/1987", "001086012303", "sang.tv@tlu.edu.vn"),
]);
// 5 dòng dữ liệu: dòng 3 trống Email, dòng 5 Ngày sinh 31/02/1990
await save("ds_5_thieu.xlsx", H, [
  row("Đào Văn Phú", "15/05/1985", "001086012311", "phu2.dv@tlu.edu.vn"),
  row("Hà Thị Quyên", "20/06/1986", "001086012312", "quyen2.ht@tlu.edu.vn"),
  row("Tống Văn Sang", "25/07/1987", "001086012313", ""),
  row("Lạc Thị Tâm", "10/08/1988", "001086012314", "tam.lt@tlu.edu.vn"),
  row("Mạc Văn Út", "31/02/1990", "001086012315", "ut.mv@tlu.edu.vn"),
]);
// Thiếu cột "Số CCCD/CMND (*)"
await save("ds_sai_cot.xlsx", H.filter((h) => !h.startsWith("Số CCCD")), [
  row("Đào Văn Phú", "15/05/1985", "001086012301", "phu.dv@tlu.edu.vn").filter((_, i) => i !== 3),
]);
// Chỉ có dòng tiêu đề
await save("ds_rong.xlsx", H, []);
// 3 dòng; dòng 2 trùng CCCD của CB2025103 đã có trong CSDL
await save("ds_trung_csdl.xlsx", H, [
  row("Đào Văn Phú", "15/05/1985", "001086012321", "phu3.dv@tlu.edu.vn"),
  row("Hà Thị Quyên", "20/06/1986", "034088034567", "quyen3.ht@tlu.edu.vn"),
  row("Tống Văn Sang", "25/07/1987", "001086012323", "sang3.tv@tlu.edu.vn"),
]);
// 3 dòng; dòng 2 và dòng 3 cùng CCCD 001086012310
await save("ds_trung_tep.xlsx", H, [
  row("Đào Văn Phú", "15/05/1985", "001086012331", "phu4.dv@tlu.edu.vn"),
  row("Hà Thị Quyên", "20/06/1986", "001086012310", "quyen4.ht@tlu.edu.vn"),
  row("Tống Văn Sang", "25/07/1987", "001086012310", "sang4.tv@tlu.edu.vn"),
]);
console.log("Đã tạo ds_3_nhansu.xlsx, ds_5_thieu.xlsx, ds_sai_cot.xlsx, ds_rong.xlsx, ds_trung_csdl.xlsx, ds_trung_tep.xlsx");
