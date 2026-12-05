import { Suspense } from "react";
import { requireRole } from "@/lib/dal";
import { DashboardShell } from "@/app/components/dashboard-shell";

async function ManagerDashboard() {
  const user = await requireRole(["manager"]);

  return (
    <DashboardShell
      name={user.name}
      email={user.email}
      role={user.role}
      title="Manager dashboard"
      description="Oversee team activity, approvals, and operational reports."
    />
  );
}

export default function ManagerPage() {
  return (
    <Suspense fallback={<main className="dash-shell">Loading…</main>}>
      <ManagerDashboard />
    </Suspense>
  );
}
