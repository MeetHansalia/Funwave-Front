"use client";

import { useMemo, useState } from "react";
import { SearchIcon } from "@/assets/svgs";
import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";
import EmployeeDetail from "./EmployeeDetail";
import {
  HR_EMPLOYEE_COLUMNS,
  HR_EMPLOYEE_STATUS_TABS,
  HR_EMPLOYEES,
} from "@/utils/staticData";
import { hrEmployeeClassNames as classNames, hrEmployeeCss } from "./style";

const ColumnsIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M4 6h16M4 12h16M4 18h16"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <circle cx="9" cy="6" r="2" fill="currentColor" />
    <circle cx="15" cy="12" r="2" fill="currentColor" />
    <circle cx="11" cy="18" r="2" fill="currentColor" />
  </svg>
);

const ExportIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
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
  if (status === "Present") return classNames.statusActive;
  if (status === "Late") return classNames.statusLate;
  if (status === "Suspended") return classNames.statusSuspended;
  return classNames.statusInactive;
};

const HrEmployee = ({ title, description }) => {
  const heading = title || "Employee";
  const subtitle =
    description || "View and manage employee directories, roles, and profiles.";

  const [deletedIds, setDeletedIds] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState({ key: null, dir: "asc" });

  const handleSort = (key) => {
    setSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" },
    );
  };

  const handleDelete = (id) => {
    setDeletedIds((prev) => [...prev, id]);
    setSelectedEmployee((prev) => (prev?.id === id ? null : prev));
  };

  const visibleEmployees = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = HR_EMPLOYEES.filter((employee) => {
      if (deletedIds.includes(employee.id)) return false;

      const matchesStatus =
        statusFilter === "all" ||
        employee.status.toLowerCase() === statusFilter;
      if (!matchesStatus) return false;
      if (!normalized) return true;

      return (
        employee.name.toLowerCase().includes(normalized) ||
        employee.email.toLowerCase().includes(normalized) ||
        employee.role.toLowerCase().includes(normalized) ||
        employee.department.toLowerCase().includes(normalized) ||
        employee.contactNumber.toLowerCase().includes(normalized)
      );
    });

    if (!sort.key) return filtered;

    return [...filtered].sort((a, b) => {
      const result = String(a[sort.key]).localeCompare(String(b[sort.key]));
      return sort.dir === "asc" ? result : -result;
    });
  }, [deletedIds, query, sort, statusFilter]);

  if (selectedEmployee) {
    return (
      <EmployeeDetail
        employee={selectedEmployee}
        onBack={() => setSelectedEmployee(null)}
        onDelete={handleDelete}
      />
    );
  }

  return (
    <section className={classNames.content}>
      <style>{hrEmployeeCss}</style>

      <PageBreadcrumb
        items={[
          { label: "HR", option: "hr-dashboard" },
          { label: heading },
        ]}
        backLabel="Back to HR dashboard"
      />

      <header className={classNames.headerRow}>
        <div className={classNames.titleBlock}>
          <h1 className={classNames.heading}>{heading}</h1>
          <p className={classNames.copy}>{subtitle}</p>
        </div>

        <button type="button" className={classNames.addBtn}>
          <span aria-hidden="true">+</span>
          <span>Add Employee</span>
        </button>
      </header>

      <div
        className={classNames.tabs}
        role="tablist"
        aria-label="Filter employees by status"
      >
        {HR_EMPLOYEE_STATUS_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={statusFilter === tab.id}
            className={
              statusFilter === tab.id ? classNames.tabActive : classNames.tab
            }
            onClick={() => setStatusFilter(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className={classNames.toolbar}>
        <label className={classNames.searchWrap}>
          <span className={classNames.searchIcon} aria-hidden="true">
            <SearchIcon />
          </span>
          <input
            type="search"
            className={classNames.searchInput}
            placeholder="Search employees..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search employees"
          />
        </label>

        <div className={classNames.toolbarActions}>
          <button type="button" className={classNames.toolBtn}>
            <ColumnsIcon />
            <span>Columns</span>
          </button>
          <button type="button" className={classNames.toolBtn}>
            <ExportIcon />
            <span>Export</span>
          </button>
        </div>
      </div>

      <div className={classNames.tableCard}>
        <div className={classNames.tableWrap}>
          <table className={classNames.table}>
            <thead>
              <tr>
                {HR_EMPLOYEE_COLUMNS.map((column) => (
                  <th key={column.key} scope="col">
                    <button
                      type="button"
                      className={classNames.thBtn}
                      onClick={() => handleSort(column.key)}
                    >
                      <span>{column.label}</span>
                      <span className={classNames.sortGlyph} aria-hidden="true">
                        ⇅
                      </span>
                    </button>
                  </th>
                ))}
                <th scope="col" aria-label="Actions" />
              </tr>
            </thead>

            <tbody>
              {visibleEmployees.length === 0 ? (
                <tr>
                  <td colSpan={6} className={classNames.empty}>
                    No employees match your filters.
                  </td>
                </tr>
              ) : (
                visibleEmployees.map((employee) => (
                  <tr
                    key={employee.id}
                    className={classNames.row}
                    onClick={() => setSelectedEmployee(employee)}
                  >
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
                      <span className={getRoleClassName(employee.roleTone)}>
                        {employee.role}
                      </span>
                    </td>
                    <td>{employee.department}</td>
                    <td>
                      <span className={getStatusClassName(employee.status)}>
                        {employee.status}
                      </span>
                    </td>
                    <td className={classNames.lastActive}>
                      {employee.contactNumber}
                    </td>
                    <td>
                      <div className={classNames.rowActions}>
                        <button
                          type="button"
                          className={classNames.editBtn}
                          aria-label={`Edit ${employee.name}`}
                          onClick={(event) => event.stopPropagation()}
                        >
                          <EditIcon />
                        </button>
                        <button
                          type="button"
                          className={classNames.deleteBtn}
                          aria-label={`Delete ${employee.name}`}
                          onClick={(event) => {
                            event.stopPropagation();
                            handleDelete(employee.id);
                          }}
                        >
                          <TrashIcon />
                        </button>
                      </div>
                    </td>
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

export default HrEmployee;
