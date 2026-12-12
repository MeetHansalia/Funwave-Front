"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SearchIcon } from "@/assets/svgs";
import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";
import {
  HR_LEAVE_PAGE_COLUMNS,
  HR_LEAVE_PAGE_ROWS,
  HR_LEAVE_PAGE_STATS,
  HR_LEAVE_PAGE_STATUS_OPTIONS,
  HR_LEAVE_PAGE_YEARS,
} from "@/utils/staticData";
import { HR_LEAVE_TEXT } from "@/utils/variables";
import {
  getLeaveTypeClassName,
  getRingClassName,
  getRingStyle,
  getStatLabelClassName,
  getStatusClassName,
  hrLeaveClassNames as classNames,
  hrLeaveCss,
} from "./style";

const LeaveStatCard = ({ stat }) => {
  return (
    <article className={classNames.statCard}>
      <div className={classNames.statBody}>
        <div className={classNames.statValueRow}>
          <span className={classNames.statValue}>{stat.value}</span>
          <span className={classNames.statTotal}>/ {stat.total}</span>
        </div>
        <p className={getStatLabelClassName(stat.tone, classNames)}>
          {stat.label}
        </p>
      </div>

      <div className={classNames.ringWrap} aria-hidden="true">
        <svg className={classNames.ringSvg} viewBox="0 0 48 48">
          <circle className={classNames.ringTrack} cx="24" cy="24" r="18" />
          <circle
            className={getRingClassName(stat.tone, classNames)}
            cx="24"
            cy="24"
            r="18"
            pathLength="100"
            style={getRingStyle(stat.percent)}
          />
        </svg>
        <span className={classNames.ringValue}>{stat.percent}%</span>
      </div>
    </article>
  );
};

const HrLeave = () => {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState(HR_LEAVE_PAGE_YEARS[0]);
  const [sort, setSort] = useState({ key: null, dir: "asc" });
  const [statusOverrides, setStatusOverrides] = useState({});
  const [openRowId, setOpenRowId] = useState(null);
  const tableCardRef = useRef(null);

  useEffect(() => {
    if (!openRowId) return undefined;

    const handleOutside = (event) => {
      if (tableCardRef.current && !tableCardRef.current.contains(event.target)) {
        setOpenRowId(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") setOpenRowId(null);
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
      HR_LEAVE_PAGE_ROWS.map((row) => ({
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
    const filtered = leaves.filter((row) => {
      if (row.year !== year) return false;
      if (!normalized) return true;

      return (
        row.name.toLowerCase().includes(normalized) ||
        row.leaveType.toLowerCase().includes(normalized) ||
        row.department.toLowerCase().includes(normalized) ||
        row.days.toLowerCase().includes(normalized) ||
        row.start.toLowerCase().includes(normalized) ||
        row.end.toLowerCase().includes(normalized) ||
        row.status.toLowerCase().includes(normalized)
      );
    });

    if (!sort.key) return filtered;

    return [...filtered].sort((a, b) => {
      const result = String(a[sort.key]).localeCompare(String(b[sort.key]));
      return sort.dir === "asc" ? result : -result;
    });
  }, [leaves, query, sort, year]);

  return (
    <section className={classNames.content}>
      <style>{hrLeaveCss}</style>

      <PageBreadcrumb
        items={[
          { label: HR_LEAVE_TEXT.breadcrumbHr, option: "hr-dashboard" },
          { label: HR_LEAVE_TEXT.breadcrumbCurrent },
        ]}
        backLabel={HR_LEAVE_TEXT.backToHrDashboard}
      />

      <header className={classNames.header}>
        <div className={classNames.headerLeft}>
          <h1 className={classNames.heading}>{HR_LEAVE_TEXT.title}</h1>
        </div>

        <button type="button" className={classNames.addBtn}>
          <span className={classNames.addBtnPlus} aria-hidden="true">
            +
          </span>
          {HR_LEAVE_TEXT.addButton}
        </button>
      </header>

      <div className={classNames.statsGrid}>
        {HR_LEAVE_PAGE_STATS.map((stat) => (
          <LeaveStatCard key={stat.id} stat={stat} />
        ))}
      </div>

      <section
        ref={tableCardRef}
        className={classNames.tableCard}
        aria-labelledby="hr-leave-table-title"
      >
        <header className={classNames.tableHeader}>
          <h2 id="hr-leave-table-title" className={classNames.tableTitle}>
            {HR_LEAVE_TEXT.tableTitle}
          </h2>

          <div className={classNames.tableActions}>
            <label className={classNames.searchWrap}>
              <span className={classNames.searchIcon} aria-hidden="true">
                <SearchIcon />
              </span>
              <input
                type="search"
                className={classNames.searchInput}
                placeholder={HR_LEAVE_TEXT.searchPlaceholder}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label={HR_LEAVE_TEXT.searchAriaLabel}
              />
            </label>

            <button type="button" className={classNames.downloadBtn}>
              {HR_LEAVE_TEXT.downloadReport}
            </button>

            <select
              className={classNames.yearSelect}
              value={year}
              onChange={(event) => setYear(event.target.value)}
              aria-label={HR_LEAVE_TEXT.yearAriaLabel}
            >
              {HR_LEAVE_PAGE_YEARS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </header>

        <div className={classNames.tableWrap}>
          <table className={classNames.table}>
            <thead>
              <tr>
                {HR_LEAVE_PAGE_COLUMNS.map((column) => (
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
                  <td
                    colSpan={HR_LEAVE_PAGE_COLUMNS.length}
                    className={classNames.empty}
                  >
                    {HR_LEAVE_TEXT.emptyState}
                  </td>
                </tr>
              ) : (
                visibleLeaves.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <div className={classNames.person}>
                        <span className={classNames.avatar} aria-hidden="true">
                          {row.initials}
                        </span>
                        <p className={classNames.name}>{row.name}</p>
                      </div>
                    </td>
                    <td>
                      <span
                        className={getLeaveTypeClassName(
                          row.leaveTone,
                          classNames,
                        )}
                      >
                        {row.leaveType}
                      </span>
                    </td>
                    <td>{row.department}</td>
                    <td>{row.days}</td>
                    <td>{row.start}</td>
                    <td>{row.end}</td>
                    <td>
                      <div className={classNames.dropdown}>
                        <button
                          type="button"
                          className={getStatusClassName(row.status, classNames)}
                          aria-haspopup="listbox"
                          aria-expanded={openRowId === row.id}
                          aria-label={`${HR_LEAVE_TEXT.statusAriaPrefix} ${row.name}`}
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
                            {HR_LEAVE_PAGE_STATUS_OPTIONS.map((option) => (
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
                                onClick={() =>
                                  handleStatusChange(row.id, option)
                                }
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
    </section>
  );
};

export default HrLeave;
