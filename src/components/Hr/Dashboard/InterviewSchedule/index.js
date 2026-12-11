"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { setSelectedOption } from "@/redux/Sidebar/slice";
import { HR_INTERVIEWS_BY_PERIOD } from "@/utils/staticData";
import {
  interviewScheduleClassNames as classNames,
  interviewScheduleCss,
} from "./style";

const getBadgeClassName = (tone) => {
  if (tone === "green") return classNames.badgeGreen;
  if (tone === "amber") return classNames.badgeAmber;
  if (tone === "red") return classNames.badgeRed;
  return classNames.badgeAccent;
};

const InterviewSchedule = () => {
  const dispatch = useDispatch();
  const [period, setPeriod] = useState("last-month");
  const interviews = HR_INTERVIEWS_BY_PERIOD[period] || [];

  return (
    <section
      className={classNames.card}
      aria-labelledby="hr-interview-schedule-title"
    >
      <style>{interviewScheduleCss}</style>

      <header className={classNames.header}>
        <h2 id="hr-interview-schedule-title" className={classNames.title}>
          Interview Schedule
        </h2>

        <div className={classNames.actions}>
          <button
            type="button"
            className={classNames.viewAllBtn}
            onClick={() => dispatch(setSelectedOption("hr-recruitment"))}
          >
            View All
          </button>

          <select
            className={classNames.periodSelect}
            value={period}
            aria-label="Interview schedule period"
            onChange={(event) => setPeriod(event.target.value)}
          >
            <option value="last-month">Last Month</option>
            <option value="this-week">This Week</option>
          </select>
        </div>
      </header>

      <div className={classNames.grid}>
        {interviews.map((item) => (
          <article key={item.id} className={classNames.item}>
            <div className={classNames.person}>
              <span className={classNames.avatar} aria-hidden="true">
                {item.initials}
              </span>
              <div className={classNames.meta}>
                <p className={classNames.name}>{item.name}</p>
                <p className={classNames.role}>{item.role}</p>
              </div>
            </div>

            <span className={getBadgeClassName(item.tone)}>{item.slot}</span>
          </article>
        ))}
      </div>
    </section>
  );
};

export default InterviewSchedule;
