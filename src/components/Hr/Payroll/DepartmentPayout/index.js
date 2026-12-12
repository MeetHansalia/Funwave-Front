"use client";

import { useMemo } from "react";
import { getDepartmentPayrollPayouts } from "@/utils/staticData";
import { HR_PAYROLL_TEXT } from "@/utils/variables";
import {
  departmentPayoutClassNames as classNames,
  departmentPayoutCss,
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

const DepartmentPayout = ({ rows, month, selectedDepartment, onSelect }) => {
  const departments = useMemo(
    () => getDepartmentPayrollPayouts(rows, month),
    [month, rows],
  );

  if (departments.length === 0) return null;

  return (
    <section
      className={classNames.section}
      aria-labelledby="hr-payroll-departments-title"
    >
      <style>{departmentPayoutCss}</style>

      <header className={classNames.header}>
        <div className={classNames.titleBlock}>
          <h2 id="hr-payroll-departments-title" className={classNames.title}>
            {HR_PAYROLL_TEXT.departmentsTitle}
          </h2>
          <p className={classNames.subtitle}>
            {HR_PAYROLL_TEXT.departmentsSubtitle}
          </p>
        </div>

        {selectedDepartment ? (
          <button
            type="button"
            className={classNames.clearBtn}
            onClick={() => onSelect(null)}
          >
            {HR_PAYROLL_TEXT.clearDepartmentFilter}
          </button>
        ) : null}
      </header>

      <div className={classNames.grid}>
        {departments.map((department) => {
          const isActive = selectedDepartment === department.name;

          return (
            <button
              key={department.id}
              type="button"
              className={isActive ? classNames.cardActive : classNames.card}
              aria-pressed={isActive}
              onClick={() =>
                onSelect(isActive ? null : department.name)
              }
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
                    {department.employees} {HR_PAYROLL_TEXT.employeesLabel}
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

              <div className={classNames.payout}>
                <span className={classNames.payoutValue}>
                  {department.totalPayoutLabel}
                </span>
                <span className={classNames.payoutLabel}>
                  {HR_PAYROLL_TEXT.payoutLabel}
                </span>
              </div>

              <div className={classNames.stats}>
                <div className={`${classNames.stat} ${classNames.paid}`}>
                  <span className={classNames.statValue}>{department.paid}</span>
                  <span className={classNames.statLabel}>
                    {HR_PAYROLL_TEXT.paidLabel}
                  </span>
                </div>
                <div className={`${classNames.stat} ${classNames.pending}`}>
                  <span className={classNames.statValue}>
                    {department.pending}
                  </span>
                  <span className={classNames.statLabel}>
                    {HR_PAYROLL_TEXT.pendingLabel}
                  </span>
                </div>
              </div>

              <div className={classNames.footer}>
                <span className={classNames.cta}>
                  {HR_PAYROLL_TEXT.viewPayout} →
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default DepartmentPayout;
