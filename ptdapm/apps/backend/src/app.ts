import { env } from "@hrms/env";
import cors from "cors";
import express from "express";
import { errorHandler, notFoundHandler } from "./common/middleware/error-handler";
import { globalRateLimit, loginRateLimit } from "./common/middleware/rate-limit";
import { accountsRouter } from "./modules/accounts/accounts.routes";
import { allowancesRouter } from "./modules/allowances/allowances.routes";
import { assignmentsRouter } from "./modules/assignments/assignments.routes";
import { authRouter } from "./modules/auth/auth.routes";
import { bankAccountsRouter } from "./modules/bank-accounts/bank-accounts.routes";
import { certificationsRouter } from "./modules/certifications/certifications.routes";
import { allowanceTypesRouter } from "./modules/config/allowance-types/allowance-types.routes";
import { contractTypesRouter } from "./modules/config/contract-types/contract-types.routes";
import { salaryGradesRouter } from "./modules/config/salary-grades/salary-grades.routes";
import { trainingTypesRouter } from "./modules/config/training-types/training-types.routes";
import {
  contractAppendicesRouter,
  contractChecksRouter,
  contractsRouter,
} from "./modules/contracts/contracts.routes";
import { dashboardRouter } from "./modules/dashboard/dashboard.routes";
import { degreesRouter } from "./modules/degrees/degrees.routes";
import { employeesExportRouter } from "./modules/employees-export/employees-export.routes";
import { employeesRouter } from "./modules/employees/employees.routes";
import { evaluationsRouter } from "./modules/evaluations/evaluations.routes";
import { familyMembersRouter } from "./modules/family-members/family-members.routes";
import { filesRouter } from "./modules/files/files.routes";
import { foreignWorkPermitsRouter } from "./modules/foreign-work-permits/foreign-work-permits.routes";
import { orgUnitsRouter } from "./modules/org-units/org-units.routes";
import { partyMembershipsRouter } from "./modules/party-memberships/party-memberships.routes";
import { previousJobsRouter } from "./modules/previous-jobs/previous-jobs.routes";
import { terminationsRouter } from "./modules/terminations/terminations.routes";
import { trainingCoursesRouter } from "./modules/training-courses/training-courses.routes";
import { trainingRegistrationsRouter } from "./modules/training-registrations/training-registrations.routes";
import { trainingResultsRouter } from "./modules/training-results/training-results.routes";
import { myTrainingRouter } from "./modules/training/training.routes";
import { jobsRouter } from "./modules/jobs/jobs.routes";

type AppOptions = {
  /** Turn off rate limiting (tests log in many times per minute). Default: true */
  rateLimit?: boolean;
};

export function createApp({ rateLimit = true }: AppOptions = {}) {
  const app = express();

  // We run behind one reverse proxy (nginx): trust its X-Forwarded-For so rate limits use the real client IP.
  app.set("trust proxy", 1);

  // ── Middleware that runs on every request ──
  app.use(cors({ origin: env.FRONTEND_URL, credentials: true }));
  app.use(express.json());
  if (rateLimit) {
    app.use(globalRateLimit);
    app.post("/auth/login", loginRateLimit);
  }

  // ── Routes ──
  app.get("/", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  app.use("/auth", authRouter);

  // Employees. The export router goes first so "/export" is not read as an :employeeId.
  app.use("/api/employees", employeesExportRouter);
  app.use("/api/employees", employeesRouter);
  app.use("/api/employees", evaluationsRouter);
  app.use("/api/employees/:employeeId", terminationsRouter);
  app.use("/api/employees/:employeeId/allowances", allowancesRouter);
  app.use("/api/employees/:employeeId/family-members", familyMembersRouter);
  app.use("/api/employees/:employeeId/bank-accounts", bankAccountsRouter);
  app.use("/api/employees/:employeeId/contracts", contractsRouter);
  app.use("/api/employees/:employeeId/contracts/:contractId/appendices", contractAppendicesRouter);
  app.use("/api/employees/:employeeId/previous-jobs", previousJobsRouter);
  app.use("/api/employees/:employeeId/party-memberships", partyMembershipsRouter);
  app.use("/api/employees/:employeeId/degrees", degreesRouter);
  app.use("/api/employees/:employeeId/certifications", certificationsRouter);
  app.use("/api/employees/:employeeId/foreign-work-permits", foreignWorkPermitsRouter);

  app.use("/api/files", filesRouter);
  app.use("/api/accounts", accountsRouter);
  app.use("/api/dashboard", dashboardRouter);
  app.use("/api/org-units", orgUnitsRouter);
  app.use("/api/org-units", assignmentsRouter);

  app.use("/api/contracts", contractChecksRouter);
  app.use("/api/jobs", jobsRouter);

  app.use("/api/config/contract-types", contractTypesRouter);
  app.use("/api/config/salary-grades", salaryGradesRouter);
  app.use("/api/config/allowance-types", allowanceTypesRouter);
  app.use("/api/config/training-types", trainingTypesRouter);

  app.use("/api/training-courses", trainingCoursesRouter);
  app.use("/api/training-courses", trainingRegistrationsRouter);
  app.use("/api/training-courses", trainingResultsRouter);
  app.use("/api/my", myTrainingRouter);

  // ── Must be last: 404 for unknown routes, then the error handler ──
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

export const app = createApp();
