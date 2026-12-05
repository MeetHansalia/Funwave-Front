import { Suspense } from "react";
import { requireRole } from "@/lib/dal";
import { DashboardShell } from "@/app/components/dashboard-shell";

async function EditorDashboard() {
  const user = await requireRole(["editor"]);

  return (
    <DashboardShell
      name={user.name}
      email={user.email}
      role={user.role}
      title="Editor dashboard"
      description="Create and update content across the Funwave experience."
    />
  );
}

export default function EditorPage() {
  return (
    <Suspense fallback={<main className="dash-shell">Loading…</main>}>
      <EditorDashboard />
    </Suspense>
  );
}
