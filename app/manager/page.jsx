import { Suspense } from "react";
import FunwaveLoader from "@/components/Dashboard/FunwaveLoader";
import { requireRole } from "@/lib/dal";
import DashboardShell from "@/app/components/dashboard-shell";

async function ManagerDashboard() {
  const user = await requireRole(["manager"]);

  return (
    <DashboardShell
      name={user.name}
      email={user.email}
      role={user.role}
      title="Manager dashboard"
      description="Coordinate teams, review operations, and track performance."
    />
  );
}

export default function ManagerPage() {
  return (
    <Suspense fallback={<FunwaveLoader />}>
      <ManagerDashboard />
    </Suspense>
  );
}
