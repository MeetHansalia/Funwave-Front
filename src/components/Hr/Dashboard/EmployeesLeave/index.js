"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SearchIcon } from "@/assets/svgs";
import {
  HR_EMPLOYEES_LEAVE,
  HR_LEAVE_COLUMNS,
  HR_STATUS_OPTIONS,
} from "@/utils/staticData";
import {
  employeesLeaveClassNames as classNames,
  employeesLeaveCss,
} from "./style";

const getStatusClassName = (status) => {
  if (status === "Approved") return classNames.statusApproved;
  if (status === "Rejected") return classNames.statusRejected;
  return classNames.statusPending;
};

const EmployeesLeave = () => {
  const [statusOverrides, setStatusOverrides] = useState({});
  const [openRowId, setOpenRowId] = useState(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState({ key: null, dir: "asc" });
  const cardRef = useRef(null);

  useEffect(() => {
    if (!openRowId) return undefined;

    const handleOutside = (event) => {
      if (cardRef.current && !cardRef.current.contains(event.target)) {
        setOpenRowId(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpenRowId(null);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [openRowId]);

  const leaves = useMemo(
    () =>
      HR_EMPLOYEES_LEAVE.map((row) => ({
        ...row,
        status: statusOverrides[row.id] ?? row.status,
      })),
    [statusOverrides],
  );

  const handleSort = (key) => {
    setSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" },
    );
  };

  const handleStatusChange = (id, nextStatus) => {
    setStatusOverrides((prev) => ({ ...prev, [id]: nextStatus }));
    setOpenRowId(null);
  };

  const visibleLeaves = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = normalized
      ? leaves.filter(
          (row) =>
            row.name.toLowerCase().includes(normalized) ||
            row.department.toLowerCase().includes(normalized) ||
            row.days.toLowerCase().includes(normalized) ||
            row.date.toLowerCase().includes(normalized) ||
            row.status.toLowerCase().includes(normalized),
        )
      : leaves;

    if (!sort.key) return filtered;

    return [...filtered].sort((a, b) => {
      const result = String(a[sort.key]).localeCompare(String(b[sort.key]));
      return sort.dir === "asc" ? result : -result;
    });
  }, [leaves, query, sort]);

  return (
    <section
      ref={cardRef}
      className={classNames.card}
      aria-labelledby="employees-leave-title"
    >
      <style>{employeesLeaveCss}</style>

      <header className={classNames.header}>
        <h2 id="employees-leave-title" className={classNames.title}>
          Employee&apos;s Leave
        </h2>

        <label className={classNames.searchWrap}>
          <span className={classNames.searchIcon} aria-hidden="true">
            <SearchIcon />
          </span>
          <input
            type="search"
            className={classNames.searchInput}
            placeholder="Search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search employee leaves"
          />
        </label>
      </header>

      <div className={classNames.tableWrap}>
        <table className={classNames.table}>
          <thead>
            <tr>
              {HR_LEAVE_COLUMNS.map((column) => (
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
            </tr>
          </thead>

          <tbody>
            {visibleLeaves.length === 0 ? (
              <tr>
                <td colSpan={5} className={classNames.empty}>
                  No leave requests match your search.
                </td>
              </tr>
            ) : (
              visibleLeaves.map((row) => (
                <tr key={row.id}>
                  <td>{row.name}</td>
                  <td>{row.department}</td>
                  <td>{row.days}</td>
                  <td>{row.date}</td>
                  <td>
                    <div className={classNames.dropdown}>
                      <button
                        type="button"
                        className={getStatusClassName(row.status)}
                        aria-haspopup="listbox"
                        aria-expanded={openRowId === row.id}
                        aria-label={`Leave status for ${row.name}`}
                        onClick={() =>
                          setOpenRowId((prev) =>
                            prev === row.id ? null : row.id,
                          )
                        }
                      >
                        <span>{row.status}</span>
                        <span aria-hidden="true">▾</span>
                      </button>

                      {openRowId === row.id ? (
                        <div className={classNames.menu} role="listbox">
                          {HR_STATUS_OPTIONS.map((option) => (
                            <button
                              key={option}
                              type="button"
                              role="option"
                              aria-selected={row.status === option}
                              className={
                                row.status === option
                                  ? classNames.menuItemActive
                                  : classNames.menuItem
                              }
                              onClick={() => handleStatusChange(row.id, option)}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default EmployeesLeave;
