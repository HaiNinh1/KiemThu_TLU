import { type ApiResponse, api } from "@/api/client";
import { queryOptions } from "@tanstack/react-query";

// ──────────────────────────────────────────
// Types (mirror dashboard.service.ts getStatistics())
// ──────────────────────────────────────────
type CountBy<K extends string> = Array<Record<K, string | null> & { count: number }>;

export type DashboardStatistics = {
  totalEmployees: number;
  totalOrgUnits: number;
  byWorkStatus: CountBy<"status">;
  byGender: CountBy<"gender">;
  newHiresByMonth: CountBy<"month">;
  terminationsByMonth: CountBy<"month">;
  totalTerminations: number;
  byOrgUnit: CountBy<"orgUnitId" | "orgUnitName">;
  orgUnitsByType: CountBy<"unitType">;
  byEducationLevel: CountBy<"level">;
  byAcademicRank: CountBy<"rank">;
  byAcademicTitle: CountBy<"title">;
  appointmentsByMonth: CountBy<"month">;
  dismissalsByMonth: CountBy<"month">;
  appointmentsByOrgUnit: CountBy<"orgUnitName">;
  totalCourses: number;
  trainingByStatus: CountBy<"status">;
  totalRegistrations: number;
  registrationsByStatus: CountBy<"status">;
  trainingResultsByStatus: CountBy<"status">;
  byContractStatus: CountBy<"status">;
  contractsByType: CountBy<"contractTypeName">;
  contractsByDocStatus: CountBy<"status">;
  totalContracts: number;
};

// ──────────────────────────────────────────
// Keys
// ──────────────────────────────────────────
export const dashboardKeys = {
  statistics: ["dashboard", "statistics"] as const,
};

// ──────────────────────────────────────────
// Queries
// ──────────────────────────────────────────
export const statisticsOptions = () =>
  queryOptions({
    queryKey: dashboardKeys.statistics,
    queryFn: () => api.get<ApiResponse<DashboardStatistics>>("/api/dashboard/statistics"),
    staleTime: 60_000, // 1 minute
  });
