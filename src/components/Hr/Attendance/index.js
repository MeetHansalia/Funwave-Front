"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { setSelectedOption } from "@/redux/Sidebar/slice";
import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";
import AttendanceRate from "@/components/Hr/Dashboard/AttendanceRate";
import { HR_ATTENDANCE_TEXT } from "@/utils/variables";
import DepartmentCards from "./DepartmentCards";
import DepartmentEmployees from "./DepartmentEmployees";
import EmployeeType from "./EmployeeType";
import { hrAttendanceClassNames as classNames, hrAttendanceCss } from "./style";

const HrAttendance = () => {
  const dispatch = useDispatch();
  const [selectedDepartment, setSelectedDepartment] = useState(null);

  if (selectedDepartment) {
    return (
      <section className={classNames.content}>
        <style>{hrAttendanceCss}</style>
        <DepartmentEmployees
          department={selectedDepartment}
          onBack={() => setSelectedDepartment(null)}
        />
      </section>
    );
  }

  return (
    <section className={classNames.content}>
      <style>{hrAttendanceCss}</style>

      <PageBreadcrumb
        items={[
          { label: HR_ATTENDANCE_TEXT.breadcrumbHr, option: "hr-dashboard" },
          { label: HR_ATTENDANCE_TEXT.breadcrumbCurrent },
        ]}
        backLabel={HR_ATTENDANCE_TEXT.backToHrDashboard}
      />

      <header className={classNames.header}>
        <div className={classNames.headerLeft}>
          <h1 className={classNames.heading}>{HR_ATTENDANCE_TEXT.todayLabel}</h1>
        </div>

        <button
          type="button"
          className={classNames.addBtn}
          onClick={() => dispatch(setSelectedOption("hr-employee"))}
        >
          <span className={classNames.addBtnPlus} aria-hidden="true">
            +
          </span>
          {HR_ATTENDANCE_TEXT.addButton}
        </button>
      </header>

      <div className={classNames.grid}>
        <AttendanceRate showFilters={false} initialPeriod="year" />
        <EmployeeType />
      </div>

      <DepartmentCards onSelect={setSelectedDepartment} />
    </section>
  );
};

export default HrAttendance;
