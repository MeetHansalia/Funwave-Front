"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import Customisebar from "@/components/Dashboard/Customisebar";
import DashboardHeader from "@/components/Dashboard/DashboardHeader";
import { SIDEBAR_VIEWS } from "@/components/sidebarViews";
import { SIDEBAR_OPTION_CONTENT } from "@/constants/sidebar";
import {
  canAccessSidebarOption,
  getDefaultSidebarOption,
} from "@/lib/roleAccess";
import { newOrderPageOpen } from "@/redux/Header/slice";
import { setSelectedOption } from "@/redux/Sidebar/slice";
import { useDispatch, useSelector } from "react-redux";

const DashboardSidebar = dynamic(
  () => import("@/components/Dashboard/Sidebar"),
  {
    ssr: false,
    loading: () => <aside className="dash-sidebar" aria-hidden="true" />,
  },
);

const DashboardShell = ({ name, email, role, title, description }) => {
  const dispatch = useDispatch();
  const selector = useSelector((state) => state.sidebarApiSlice);
  const selectedOption = selector.selectedOption;
  const hasAccess = canAccessSidebarOption(role, selectedOption);
  const safeOption = hasAccess
    ? selectedOption
    : getDefaultSidebarOption(role);
  const SelectedView = SIDEBAR_VIEWS[safeOption];
  const optionContent = SIDEBAR_OPTION_CONTENT[safeOption];
  const viewTitle =
    safeOption === "dashboard"
      ? title || optionContent?.title
      : optionContent?.title;
  const viewDescription =
    safeOption === "dashboard"
      ? description || optionContent?.description
      : optionContent?.description;

  useEffect(() => {
    if (!hasAccess) {
      dispatch(setSelectedOption(safeOption));
      dispatch(newOrderPageOpen(false));
    }
  }, [dispatch, hasAccess, safeOption]);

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
