import { Suspense } from "react";
import FunwaveLoader from "@/components/Dashboard/FunwaveLoader";
import { requireRole } from "@/lib/dal";
import DashboardShell from "@/app/components/dashboard-shell";

async function HrDashboard() {
  const user = await requireRole(["hr"]);

  return (
    <DashboardShell
      name={user.name}
      email={user.email}
      role={user.role}
      title="HR dashboard"
      description="Manage employees, attendance, leave, payroll, and recruitment."
    />
  );
}

export default function HrPage() {
  return (
    <Suspense fallback={<FunwaveLoader />}>
      <HrDashboard />
    </Suspense>
  );
}
