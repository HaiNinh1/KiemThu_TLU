// Hàm thuần kiểm tra định dạng số hợp đồng, ngày dd/mm/yyyy, thời hạn và tệp PDF (ngoài phạm vi coverage *.service.ts).

export function isValidContractNo(contractNo: string): boolean {
  return /^[\p{Lu}0-9\-\/]+$/u.test(contractNo);
}

export function toIsoDate(value: string): string | null {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
  if (!m) {
    return null;
  }
  const day = Number(m[1]);
  const month = Number(m[2]);
  const year = Number(m[3]);
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month - 1 ||
    dt.getUTCDate() !== day
  ) {
    return null;
  }
  return `${m[3]}-${m[2]}-${m[1]}`;
}

export function isPdfFile(fileName: string): boolean {
  return fileName.trim().toLowerCase().endsWith(".pdf");
}

export function trimOptional(value?: string): string {
  return value ? value.trim() : "";
}

export function resolveFileName(newFileName: string, existingFileName: string): string {
  return newFileName || existingFileName;
}

export function endOfTerm(fromIso: string, months: number): string {
  const [yStr, mStr, dStr] = fromIso.split("-");
  const y = Number(yStr);
  const m = Number(mStr);
  const d = Number(dStr);
  const targetZeroMonth = m - 1 + months;
  const targetYear = y + Math.floor(targetZeroMonth / 12);
  const targetMonth = targetZeroMonth % 12;
  const lastDayOfTargetMonth = new Date(
    Date.UTC(targetYear, targetMonth + 1, 0)
  ).getUTCDate();
  const clampedDay = Math.min(d, lastDayOfTargetMonth);
  const dt = new Date(Date.UTC(targetYear, targetMonth, clampedDay));
  dt.setUTCDate(dt.getUTCDate() - 1);
  return dt.toISOString().slice(0, 10);
}

export function isDurationWithin(
  fromIso: string,
  toIso: string,
  minMonths: number,
  maxMonths: number
): boolean {
  return (
    toIso >= endOfTerm(fromIso, minMonths) &&
    toIso <= endOfTerm(fromIso, maxMonths)
  );
}

export function hasContractOverlap(
  effectiveFromIso: string,
  contracts: Array<{ effectiveTo: string; terminatedOn?: string | null }>
): boolean {
  return contracts.some(
    (c) => effectiveFromIso <= (c.terminatedOn || c.effectiveTo)
  );
}

export function hasValidContract(
  contracts: Array<{ status: string }>
): boolean {
  return contracts.some((c) => c.status === "valid");
}
