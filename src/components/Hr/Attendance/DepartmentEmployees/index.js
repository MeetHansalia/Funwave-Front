"use client";

import { useMemo, useState } from "react";
import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";
import {
  getDepartmentAttendanceStats,
  HR_EMPLOYEE_STATUS_TABS,
  HR_EMPLOYEES,
} from "@/utils/staticData";
import { HR_ATTENDANCE_TEXT } from "@/utils/variables";
import {
  departmentEmployeesClassNames as classNames,
  departmentEmployeesCss,
  getRoleClassName,
  getStatusClassName,
} from "./style";

const DepartmentEmployees = ({ department, onBack }) => {
  const [statusFilter, setStatusFilter] = useState("all");

  const employees = useMemo(
    () =>
      HR_EMPLOYEES.filter(
        (employee) => employee.department === department.name,
      ),
    [department.name],
  );
  const stats = useMemo(
    () => getDepartmentAttendanceStats(employees),
    [employees],
  );
  const visibleEmployees = useMemo(() => {
    if (statusFilter === "all") return employees;
    return employees.filter(
      (employee) => employee.status.toLowerCase() === statusFilter,
    );
  }, [employees, statusFilter]);

  return (
    <section className={classNames.page} aria-labelledby="hr-dept-employees-title">
      <style>{departmentEmployeesCss}</style>

      <PageBreadcrumb
        items={[
          { label: HR_ATTENDANCE_TEXT.breadcrumbHr, option: "hr-dashboard" },
          {
            label: HR_ATTENDANCE_TEXT.breadcrumbCurrent,
            onClick: onBack,
          },
          { label: HR_ATTENDANCE_TEXT.breadcrumbTeam },
        ]}
        onBack={onBack}
        backLabel={HR_ATTENDANCE_TEXT.backToAttendance}
      />

      <header className={classNames.header}>
        <div className={classNames.titleBlock}>
          <h1 id="hr-dept-employees-title" className={classNames.heading}>
            {department.name}
          </h1>
          <div className={classNames.metaRow}>
            <p className={classNames.copy}>
              {employees.length}{" "}
              {HR_ATTENDANCE_TEXT.employeesLabel.toLowerCase()}{" "}
              {HR_ATTENDANCE_TEXT.departmentEmployeesCopy}
            </p>

            <div
              className={classNames.tabs}
              role="tablist"
              aria-label={HR_ATTENDANCE_TEXT.statusFilterAriaLabel}
            >
              {HR_EMPLOYEE_STATUS_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={statusFilter === tab.id}
                  className={
                    statusFilter === tab.id
                      ? classNames.tabActive
                      : classNames.tab
                  }
                  onClick={() => setStatusFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={classNames.stats}>
          <div className={`${classNames.stat} ${classNames.present}`}>
            <span className={classNames.statValue}>{stats.present}</span>
            <span className={classNames.statLabel}>
              {HR_ATTENDANCE_TEXT.presentLabel}
            </span>
          </div>
          <div className={`${classNames.stat} ${classNames.late}`}>
            <span className={classNames.statValue}>{stats.late}</span>
            <span className={classNames.statLabel}>
              {HR_ATTENDANCE_TEXT.lateLabel}
            </span>
          </div>
          <div className={`${classNames.stat} ${classNames.absent}`}>
            <span className={classNames.statValue}>{stats.absent}</span>
            <span className={classNames.statLabel}>
              {HR_ATTENDANCE_TEXT.absentLabel}
            </span>
          </div>
        </div>
      </header>

      <div className={classNames.tableCard}>
        <div className={classNames.tableWrap}>
          <table className={classNames.table}>
            <thead>
              <tr>
                <th scope="col">Employee</th>
                <th scope="col">Role</th>
                <th scope="col">Status</th>
                <th scope="col">Contact</th>
              </tr>
            </thead>
            <tbody>
              {visibleEmployees.length === 0 ? (
                <tr>
                  <td colSpan={4} className={classNames.empty}>
                    {HR_ATTENDANCE_TEXT.departmentEmployeesEmpty}
                  </td>
                </tr>
              ) : (
                visibleEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td>
                      <div className={classNames.person}>
                        <span className={classNames.avatar} aria-hidden="true">
                          {employee.initials}
                        </span>
                        <div>
                          <p className={classNames.name}>{employee.name}</p>
                          <p className={classNames.email}>{employee.email}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span
                        className={getRoleClassName(
                          employee.roleTone,
                          classNames,
                        )}
                      >
                        {employee.role}
                      </span>
                    </td>
                    <td>
                      <span
                        className={getStatusClassName(
                          employee.status,
                          classNames,
                        )}
                      >
                        {employee.status}
                      </span>
                    </td>
                    <td>{employee.contactNumber}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default DepartmentEmployees;
