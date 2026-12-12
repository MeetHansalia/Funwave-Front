"use client";

import { useMemo } from "react";
import {
  getDepartmentAttendanceStats,
  HR_ATTENDANCE_DEPARTMENTS,
  HR_EMPLOYEES,
} from "@/utils/staticData";
import { HR_ATTENDANCE_TEXT } from "@/utils/variables";
import {
  departmentCardsClassNames as classNames,
  departmentCardsCss,
  getIconClassName,
} from "./style";

const DepartmentIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M4 20V9.5L12 4l8 5.5V20"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9 20v-5h6v5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const DepartmentCards = ({ onSelect }) => {
  const departments = useMemo(() => {
    return HR_ATTENDANCE_DEPARTMENTS.map((department) => {
      const employees = HR_EMPLOYEES.filter(
        (employee) => employee.department === department.name,
      );
      const stats = getDepartmentAttendanceStats(employees);
      const members = employees.slice(0, 4).map((employee) => employee.initials);

      return {
        ...department,
        ...stats,
        employees,
        members,
        total: employees.length,
      };
    });
  }, []);

  return (
    <section className={classNames.section} aria-labelledby="hr-departments-title">
      <style>{departmentCardsCss}</style>

      <header className={classNames.header}>
        <h2 id="hr-departments-title" className={classNames.title}>
          {HR_ATTENDANCE_TEXT.departmentsTitle}
        </h2>
        <p className={classNames.subtitle}>
          {HR_ATTENDANCE_TEXT.departmentsSubtitle}
        </p>
      </header>

      <div className={classNames.grid}>
        {departments.map((department) => (
          <button
            key={department.id}
            type="button"
            className={classNames.card}
            onClick={() => onSelect(department)}
          >
            <div className={classNames.cardTop}>
              <span
                className={getIconClassName(department.tone, classNames)}
                aria-hidden="true"
              >
                <DepartmentIcon />
              </span>

              <div className={classNames.meta}>
                <p className={classNames.name}>{department.name}</p>
                <p className={classNames.count}>
                  {department.total} {HR_ATTENDANCE_TEXT.employeesLabel}
                </p>
              </div>

              {department.members.length > 0 ? (
                <div className={classNames.avatars} aria-hidden="true">
                  {department.members.map((initials, index) => (
                    <span
                      key={`${department.id}-${initials}-${index}`}
                      className={classNames.avatar}
                    >
                      {initials}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>

            <div className={classNames.stats}>
              <div className={`${classNames.stat} ${classNames.present}`}>
                <span className={classNames.statValue}>{department.present}</span>
                <span className={classNames.statLabel}>
                  {HR_ATTENDANCE_TEXT.presentLabel}
                </span>
              </div>
              <div className={`${classNames.stat} ${classNames.late}`}>
                <span className={classNames.statValue}>{department.late}</span>
                <span className={classNames.statLabel}>
                  {HR_ATTENDANCE_TEXT.lateLabel}
                </span>
              </div>
              <div className={`${classNames.stat} ${classNames.absent}`}>
                <span className={classNames.statValue}>{department.absent}</span>
                <span className={classNames.statLabel}>
                  {HR_ATTENDANCE_TEXT.absentLabel}
                </span>
              </div>
            </div>

            <div className={classNames.footer}>
              <span className={classNames.cta}>
                {HR_ATTENDANCE_TEXT.viewEmployees} →
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

export default DepartmentCards;
