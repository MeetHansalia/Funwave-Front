"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { setSelectedOption } from "@/redux/Sidebar/slice";
import {
  AnnouncementIllustration,
  CalendarIcon,
  JobApplicantsIcon,
  NewEmployeeIcon,
  OnLeaveIcon,
  OverTimeIcon,
  StatSparkline,
  TotalEmployeeIcon,
} from "./icons";
import AttendanceRate from "./AttendanceRate";
import EmployeesLeave from "./EmployeesLeave";
import InterviewSchedule from "./InterviewSchedule";
import RecentJobApplications from "./RecentJobApplications";
import TaskUpdate from "./TaskUpdate";
import TeamCard from "./TeamCard";
import { HR_DASHBOARD_METRICS } from "@/utils/staticData";
import { hrDashboardClassNames as classNames, hrDashboardCss } from "./style";

const METRIC_ICONS = {
  totalEmployees: TotalEmployeeIcon,
  newEmployee: NewEmployeeIcon,
  onLeave: OnLeaveIcon,
  jobApplicants: JobApplicantsIcon,
  overTime: OverTimeIcon,
};

const HrDashboard = ({ title }) => {
  const dispatch = useDispatch();
  const [headerEntered, setHeaderEntered] = useState(false);
  const heading = title || "HR Dashboard";
  const headerClassName = headerEntered
    ? `${classNames.header} is-entered`
    : classNames.header;

  const handleHeaderEnterEnd = (event) => {
    if (event.animationName === "hrFadeUp") {
      setHeaderEntered(true);
    }
  };

  return (
    <section className={classNames.content}>
      <style>{hrDashboardCss}</style>

      <header
        className={headerClassName}
        onAnimationEnd={handleHeaderEnterEnd}
      >
        <div className={classNames.headerRow}>
          <div className={classNames.headerLeft}>
            <h1 className={classNames.heading}>{heading}</h1>
            <span className={classNames.headingBar} aria-hidden="true" />
            <p className={classNames.dateRange}>
              <CalendarIcon />
              <span>Mon, Aug 01, 2024 - Sep 01, 2024</span>
            </p>
          </div>

          <button
            type="button"
            className={classNames.addBtn}
            onClick={() => dispatch(setSelectedOption("hr-employee"))}
          >
            <span className={classNames.addBtnPlus} aria-hidden="true">
              +
            </span>
            Add Employee
          </button>
        </div>
      </header>

      <div className={classNames.cardsGrid}>
        {HR_DASHBOARD_METRICS.map(
          ({ id, value, label, change, direction, iconKey }) => {
            const Icon = METRIC_ICONS[iconKey];
            const isUp = direction === "up";
            return (
            <article key={id} className={classNames.statCard}>
              <div className={classNames.statTop}>
                <span className={classNames.iconBadge}>
                  <Icon />
                </span>
                {id !== "total-employees" ? (
                  <span
                    className={
                      isUp ? classNames.trendPillUp : classNames.trendPillDown
                    }
                  >
                    <span aria-hidden="true">{isUp ? "↑" : "↓"}</span>
                    <span>{change}</span>
                  </span>
                ) : null}
              </div>

              <p className={classNames.statValue}>{value}</p>
              <p className={classNames.statLabel}>{label}</p>

              <div className={classNames.sparkWrap}>
                <StatSparkline id={id} />
              </div>
            </article>
          );
        },
        )}

        <article className={classNames.announcementCard}>
          <div className={classNames.announcementBody}>
            <div>
              <h2 className={classNames.announcementTitle}>
                Create Announcement
              </h2>
              <p className={classNames.announcementCopy}>
                Make an announcement to your employee
              </p>
            </div>

            <button type="button" className={classNames.announcementBtn}>
              Create Now
            </button>
          </div>

          <div className={classNames.announcementArt}>
            <AnnouncementIllustration />
          </div>
        </article>
      </div>

      <div className={classNames.bottomGrid}>
        <RecentJobApplications />
        <EmployeesLeave />
      </div>

      <div className={classNames.teamAttendanceGrid}>
        <TeamCard />
        <AttendanceRate />
      </div>

      <div className={classNames.scheduleTaskGrid}>
        <InterviewSchedule />
        <TaskUpdate />
      </div>
    </section>
  );
};

export default HrDashboard;
