"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { setSelectedOption } from "@/redux/Sidebar/slice";
import {
  HR_RECENT_JOB_APPLICATIONS,
  HR_STATUS_OPTIONS,
} from "@/utils/staticData";
import {
  recentJobsClassNames as classNames,
  recentJobsCss,
} from "./style";

const getStatusClassName = (status) => {
  if (status === "Approved") return classNames.statusApproved;
  if (status === "Rejected") return classNames.statusRejected;
  return classNames.statusPending;
};

const RecentJobApplications = () => {
  const dispatch = useDispatch();
  const [statusOverrides, setStatusOverrides] = useState({});

  const applications = HR_RECENT_JOB_APPLICATIONS.map((item) => ({
    ...item,
    status: statusOverrides[item.id] ?? item.status,
  }));

  const handleStatusChange = (id, nextStatus) => {
    setStatusOverrides((prev) => ({ ...prev, [id]: nextStatus }));
  };

  return (
    <section
      className={classNames.card}
      aria-labelledby="recent-job-applications-title"
    >
      <style>{recentJobsCss}</style>

      <header className={classNames.header}>
        <h2 id="recent-job-applications-title" className={classNames.title}>
          Recent Job Application
        </h2>
        <button
          type="button"
          className={classNames.viewAllBtn}
          onClick={() => dispatch(setSelectedOption("hr-recruitment"))}
        >
          View All
        </button>
      </header>

      <ul className={classNames.list}>
        {applications.map((item) => (
          <li key={item.id} className={classNames.row}>
            <div className={classNames.person}>
              <span className={classNames.avatar} aria-hidden="true">
                {item.initials}
              </span>
              <div className={classNames.meta}>
                <p className={classNames.name}>{item.name}</p>
                <p className={classNames.role}>{item.role}</p>
              </div>
            </div>

            <select
              className={getStatusClassName(item.status)}
              value={item.status}
              aria-label={`Status for ${item.name}`}
              onChange={(event) =>
                handleStatusChange(item.id, event.target.value)
              }
            >
              {HR_STATUS_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default RecentJobApplications;
