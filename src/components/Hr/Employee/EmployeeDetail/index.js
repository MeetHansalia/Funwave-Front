"use client";

import { useState } from "react";
import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";
import { HR_EMPLOYEE_PERMISSIONS } from "@/utils/staticData";
import { HR_EMPLOYEE_DETAIL_TEXT } from "@/utils/variables";
import {
  employeeDetailClassNames as classNames,
  employeeDetailCss,
} from "./style";

const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

const AccountIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect
      x="3"
      y="5"
      width="18"
      height="14"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <path
      d="m3 7 9 6 9-6"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ShieldIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const getRoleClassName = (tone) => {
  if (tone === "accent") return classNames.roleAccent;
  if (tone === "amber") return classNames.roleAmber;
  return classNames.roleNeutral;
};

const getStatusClassName = (status) => {
  if (status === "Present") return classNames.statusPresent;
  if (status === "Late") return classNames.statusLate;
  if (status === "Suspended") return classNames.statusSuspended;
  return classNames.statusAbsent;
};

const EmployeeDetail = ({ employee, onBack, onDelete }) => {
  const [grantedPermissions, setGrantedPermissions] = useState(
    employee.permissions || [],
  );

  const togglePermission = (permission) => {
    setGrantedPermissions((prev) =>
      prev.includes(permission)
        ? prev.filter((item) => item !== permission)
        : [...prev, permission],
    );
  };

  return (
    <section className={classNames.content}>
      <style>{employeeDetailCss}</style>

      <PageBreadcrumb
        items={[
          { label: HR_EMPLOYEE_DETAIL_TEXT.breadcrumbHr, option: "hr-dashboard" },
          { label: HR_EMPLOYEE_DETAIL_TEXT.breadcrumbEmployees, onClick: onBack },
          { label: employee.name },
        ]}
        onBack={onBack}
        backLabel={HR_EMPLOYEE_DETAIL_TEXT.backLabel}
      />

      <header className={classNames.headerRow}>
        <div className={classNames.titleBlock}>
          <h1 className={classNames.heading}>{employee.name}</h1>
          <p className={classNames.email}>{employee.email}</p>
        </div>

        <div className={classNames.actions}>
          <button type="button" className={classNames.editBtn}>
            <EditIcon />
            <span>{HR_EMPLOYEE_DETAIL_TEXT.editButton}</span>
          </button>
          <button
            type="button"
            className={classNames.deleteBtn}
            onClick={() => onDelete?.(employee.id)}
          >
            <TrashIcon />
            <span>{HR_EMPLOYEE_DETAIL_TEXT.deleteButton}</span>
          </button>
        </div>
      </header>

      <div className={classNames.grid}>
        <article className={classNames.card}>
          <div className={classNames.cardHeader}>
            <div className={classNames.cardTitleRow}>
              <span className={classNames.cardIcon}>
                <UserIcon />
              </span>
              <h2 className={classNames.cardTitle}>
                {HR_EMPLOYEE_DETAIL_TEXT.profileTitle}
              </h2>
            </div>
            <p className={classNames.cardSubtitle}>
              {HR_EMPLOYEE_DETAIL_TEXT.profileSubtitle}
            </p>
          </div>

          <div className={classNames.profileTop}>
            <span className={classNames.avatar} aria-hidden="true">
              {employee.initials}
            </span>
            <div className={classNames.profileMeta}>
              <p className={classNames.profileName}>{employee.name}</p>
              <p className={classNames.profileEmail}>{employee.email}</p>
              <span className={getRoleClassName(employee.roleTone)}>
                {employee.role}
              </span>
            </div>
          </div>

          <div className={classNames.divider} />

          <div className={classNames.infoList}>
            <div className={classNames.infoRow}>
              <span className={classNames.infoLabel}>
                {HR_EMPLOYEE_DETAIL_TEXT.departmentLabel}
              </span>
              <span className={classNames.infoValue}>{employee.department}</span>
            </div>
          </div>
        </article>

        <article className={classNames.card}>
          <div className={classNames.cardHeader}>
            <div className={classNames.cardTitleRow}>
              <span className={classNames.cardIcon}>
                <AccountIcon />
              </span>
              <h2 className={classNames.cardTitle}>
                {HR_EMPLOYEE_DETAIL_TEXT.accountTitle}
              </h2>
            </div>
            <p className={classNames.cardSubtitle}>
              {HR_EMPLOYEE_DETAIL_TEXT.accountSubtitle}
            </p>
          </div>

          <div className={classNames.infoList}>
            <div className={classNames.infoRow}>
              <span className={classNames.infoLabel}>
                {HR_EMPLOYEE_DETAIL_TEXT.statusLabel}
              </span>
              <span className={getStatusClassName(employee.status)}>
                {employee.status}
              </span>
            </div>

            <div className={classNames.infoRow}>
              <span className={classNames.infoLabel}>
                {HR_EMPLOYEE_DETAIL_TEXT.departmentLabel}
              </span>
              <span className={classNames.infoValue}>{employee.department}</span>
            </div>

            <div className={classNames.infoRow}>
              <span className={classNames.infoLabel}>
                {HR_EMPLOYEE_DETAIL_TEXT.joinDateLabel}
              </span>
              <span className={classNames.infoValue}>{employee.joinDate}</span>
            </div>

            <div className={classNames.infoRow}>
              <span className={classNames.infoLabel}>
                {HR_EMPLOYEE_DETAIL_TEXT.contactLabel}
              </span>
              <span className={classNames.infoValue}>
                {employee.contactNumber}
              </span>
            </div>
          </div>
        </article>

        <article className={classNames.card}>
          <div className={classNames.cardHeader}>
            <div className={classNames.cardTitleRow}>
              <span className={classNames.cardIcon}>
                <ShieldIcon />
              </span>
              <h2 className={classNames.cardTitle}>
                {HR_EMPLOYEE_DETAIL_TEXT.permissionsTitle}
              </h2>
            </div>
            <p className={classNames.cardSubtitle}>
              {HR_EMPLOYEE_DETAIL_TEXT.permissionsSubtitle}
            </p>
          </div>

          <div className={classNames.permissionsGrid}>
            {HR_EMPLOYEE_PERMISSIONS.map((permission) => {
              const isGranted = grantedPermissions.includes(permission);
              return (
                <button
                  key={permission}
                  type="button"
                  aria-pressed={isGranted}
                  className={
                    isGranted
                      ? classNames.permissionGranted
                      : classNames.permissionPill
                  }
                  onClick={() => togglePermission(permission)}
                >
                  {permission}
                </button>
              );
            })}
          </div>
        </article>
      </div>
    </section>
  );
};

export default EmployeeDetail;
