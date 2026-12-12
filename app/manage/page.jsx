import { Suspense } from "react";
import FunwaveLoader from "@/components/Dashboard/FunwaveLoader";
import { requireRole } from "@/lib/dal";
import DashboardShell from "@/app/components/dashboard-shell";

async function ManageDashboard() {
  const user = await requireRole(["manage"]);

  return (
    <DashboardShell
      name={user.name}
      email={user.email}
      role={user.role}
      title="Manage dashboard"
      description="Oversee team activity, approvals, and operational reports."
    />
  );
}

export default function ManagePage() {
  return (
    <Suspense fallback={<FunwaveLoader />}>
      <ManageDashboard />
    </Suspense>
  );
}
