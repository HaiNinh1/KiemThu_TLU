import { env } from "@hrms/env";
import { app } from "./app";
import { startScheduler } from "./modules/jobs/scheduler";

app.listen(env.PORT, () => {
  console.log(`Server running at http://localhost:${env.PORT}`);
  startScheduler();
});
