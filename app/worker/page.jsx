import { Suspense } from "react";
import FunwaveLoader from "@/components/Dashboard/FunwaveLoader";
import { requireRole } from "@/lib/dal";
import DashboardShell from "@/app/components/dashboard-shell";

async function WorkerDashboard() {
  const user = await requireRole(["worker"]);

  return (
    <DashboardShell
      name={user.name}
      email={user.email}
      role={user.role}
      title="Worker dashboard"
      description="Complete assigned tasks, update orders, and track daily work."
    />
  );
}

export default function WorkerPage() {
  return (
    <Suspense fallback={<FunwaveLoader />}>
      <WorkerDashboard />
    </Suspense>
  );
}
