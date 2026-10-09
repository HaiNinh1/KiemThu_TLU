import { createFileRoute } from "@tanstack/react-router";

// The employee list (UC 1.29) is drawn by the `/employees` layout route (employees.tsx);
// this index route only exists so `/employees/` matches and renders nothing extra.
export const Route = createFileRoute("/_authenticated/employees/")({
  component: () => null,
});
