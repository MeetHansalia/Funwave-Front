"use client";

import dynamic from "next/dynamic";
import Customisebar from "@/components/Dashboard/Customisebar";
import DashboardHeader from "@/components/Dashboard/DashboardHeader";
import { SIDEBAR_VIEWS } from "@/components/sidebarViews";
import { SIDEBAR_OPTION_CONTENT } from "@/constants/sidebar";
import { useSelector } from "react-redux";

const DashboardSidebar = dynamic(
  () => import("@/components/Dashboard/Sidebar"),
  {
    ssr: false,
    loading: () => <aside className="dash-sidebar" aria-hidden="true" />,
  },
);

const DashboardShell = ({
  name,
  email,
  role,
  title,
  description,
}) => {
  const selector = useSelector((state) => state.sidebarApiSlice);
  const selectedOption = selector.selectedOption;
  const SelectedView = SIDEBAR_VIEWS[selectedOption];
  const optionContent = SIDEBAR_OPTION_CONTENT[selectedOption];
  const viewTitle =
    selectedOption === "dashboard"
      ? title || optionContent?.title
      : optionContent?.title;
  const viewDescription =
    selectedOption === "dashboard"
      ? description || optionContent?.description
      : optionContent?.description;

  return (
    <main className="dash-shell">
      <DashboardSidebar role={role} name={name} />

      <div className="dash-main">
        <DashboardHeader role={role} name={name} email={email} />

        {SelectedView ? (
          <SelectedView
            title={viewTitle}
            description={viewDescription}
            name={name}
          />
        ) : null}
      </div>

      <Customisebar />
    </main>
  );
};

export default DashboardShell;
