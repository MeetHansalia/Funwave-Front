"use client";

import dynamic from "next/dynamic";
import Customisebar from "@/components/Dashboard/Customisebar";
import DashboardHeader from "@/components/Dashboard/DashboardHeader";

const DashboardSidebar = dynamic(
  () => import("@/components/Dashboard/Sidebar"),
  {
    ssr: false,
    loading: () => <aside className="dash-sidebar" aria-hidden="true" />,
  },
);

export default function DashboardShell({
  name,
  email,
  role,
  title,
  description,
}) {
  return (
    <main className="dash-shell">
      <DashboardSidebar role={role} name={name} />

      <div className="dash-main">
        <DashboardHeader role={role} name={name} email={email} />

        {(title || description) && (
          <section className="dash-content">
            {title ? <h1>{title}</h1> : null}
            {description ? <p className="dash-copy">{description}</p> : null}
            {name ? <p className="dash-welcome">Welcome back, {name}.</p> : null}
          </section>
        )}
      </div>

      <Customisebar />
    </main>
  );
}
