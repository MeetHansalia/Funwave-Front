import { Suspense } from "react";
import { requireRole } from "@/lib/dal";
import { DashboardShell } from "@/app/components/dashboard-shell";

async function AdminDashboard() {
  const user = await requireRole(["admin"]);

  return (
    <DashboardShell
      name={user.name}
      email={user.email}
      role={user.role}
      title="Admin dashboard"
      description="Full platform control: users, roles, billing, and system settings."
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<main className="dash-shell">Loading…</main>}>
      <AdminDashboard />
    </Suspense>
  );
}
