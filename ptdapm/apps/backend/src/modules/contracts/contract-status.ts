import type { ContractStatusCode } from "@hrms/shared";
import { desc, eq } from "drizzle-orm";
import type { db } from "../../db";
import { employees, employmentContracts } from "../../db/schema";

export type DbOrTx = typeof db | Parameters<Parameters<typeof db.transaction>[0]>[0];

// ── Date helpers (dates are "YYYY-MM-DD" strings, compared lexically) ──────

/** Local calendar date of `date` as "YYYY-MM-DD". */
export function toDateString(date: Date): string {
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${mm}-${dd}`;
}

function parseDate(value: string): Date {
  return new Date(`${value}T00:00:00.000Z`);
}

function formatUtc(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function addDays(value: string, days: number): string {
  const date = parseDate(value);
  date.setUTCDate(date.getUTCDate() + days);
  return formatUtc(date);
}

/** Adds months, clamping to the last day of the target month (31/01 + 1 → 28/02). */
export function addMonths(value: string, months: number): string {
  const date = parseDate(value);
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months);
  const lastDay = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  date.setUTCDate(Math.min(day, lastDay));
  return formatUtc(date);
}

/** Whole days from `from` to `to` (negative when `to` is earlier). */
export function daysBetween(from: string, to: string): number {
  return Math.round((parseDate(to).getTime() - parseDate(from).getTime()) / 86_400_000);
}

/**
 * Contract length must be between min and max months, where a contract of N months
 * ends on effectiveFrom + N months − 1 day.
 */
export function isDurationWithin(
  effectiveFrom: string,
  effectiveTo: string,
  minMonths: number,
  maxMonths: number,
): boolean {
  const shortestEnd = addDays(addMonths(effectiveFrom, minMonths), -1);
  const longestEnd = addDays(addMonths(effectiveFrom, maxMonths), -1);
  return effectiveTo >= effectiveFrom && effectiveTo >= shortestEnd && effectiveTo <= longestEnd;
}

/** Last day a contract was in force: the early-termination date if any, else its expiry. */
export function contractEndDate(contract: {
  effectiveTo: string;
  terminatedOn: string | null;
}): string {
  return contract.terminatedOn ?? contract.effectiveTo;
}

// ── Employee contract status ────────────────────────────────────────────────

const OPEN_STATUSES = new Set(["not_effective", "valid", "renewal_wait"]);

/**
 * Sets employees.contractStatus from the employee's contracts:
 * the newest (by effective date) contract that is not yet expired decides the status;
 * if every contract is expired → "expired"; with no contracts → "none".
 */
export async function recomputeEmployeeContractStatus(
  tx: DbOrTx,
  employeeId: string,
): Promise<ContractStatusCode> {
  const contracts = await tx
    .select({ status: employmentContracts.status })
    .from(employmentContracts)
    .where(eq(employmentContracts.employeeId, employeeId))
    .orderBy(desc(employmentContracts.effectiveFrom), desc(employmentContracts.createdAt));

  let status: ContractStatusCode = "none";
  if (contracts.length > 0) {
    const open = contracts.find((c) => OPEN_STATUSES.has(c.status));
    status = open ? (open.status as ContractStatusCode) : "expired";
  }

  await tx
    .update(employees)
    .set({ contractStatus: status, updatedAt: new Date() })
    .where(eq(employees.id, employeeId));

  return status;
}
