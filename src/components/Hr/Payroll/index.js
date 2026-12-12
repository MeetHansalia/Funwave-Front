"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SearchIcon } from "@/assets/svgs";
import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";
import {
  HR_PAYROLL_COLUMNS,
  HR_PAYROLL_MONTHS,
  HR_PAYROLL_ROWS,
  HR_PAYROLL_STATS,
  HR_PAYROLL_STATUS_OPTIONS,
  HR_PAYROLL_STATUS_TABS,
} from "@/utils/staticData";
import { HR_PAYROLL_TEXT } from "@/utils/variables";
import {
  getStatToneClassName,
  getStatusClassName,
  getTrendClassName,
  hrPayrollClassNames as classNames,
  hrPayrollCss,
} from "./style";

const HrPayroll = () => {
  const [query, setQuery] = useState("");
  const [month, setMonth] = useState(HR_PAYROLL_MONTHS[0]);
  const [statusFilter, setStatusFilter] = useState("all");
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

  const rows = useMemo(
    () =>
      HR_PAYROLL_ROWS.map((row) => ({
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

  const visibleRows = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = rows.filter((row) => {
      if (row.month !== month) return false;
      if (
        statusFilter !== "all" &&
        row.status.toLowerCase() !== statusFilter
      ) {
        return false;
      }
      if (!normalized) return true;

      return (
        row.name.toLowerCase().includes(normalized) ||
        row.department.toLowerCase().includes(normalized) ||
        row.basic.toLowerCase().includes(normalized) ||
        row.netPay.toLowerCase().includes(normalized) ||
        row.status.toLowerCase().includes(normalized)
      );
    });

    if (!sort.key) return filtered;

    return [...filtered].sort((a, b) => {
      const result = String(a[sort.key]).localeCompare(String(b[sort.key]));
      return sort.dir === "asc" ? result : -result;
    });
  }, [month, query, rows, sort, statusFilter]);

  return (
    <section className={classNames.content}>
      <style>{hrPayrollCss}</style>

      <PageBreadcrumb
        items={[
          { label: HR_PAYROLL_TEXT.breadcrumbHr, option: "hr-dashboard" },
          { label: HR_PAYROLL_TEXT.breadcrumbCurrent },
        ]}
        backLabel={HR_PAYROLL_TEXT.backToHrDashboard}
      />

      <header className={classNames.header}>
        <div className={classNames.headerLeft}>
          <h1 className={classNames.heading}>{HR_PAYROLL_TEXT.title}</h1>
          <p className={classNames.subtitle}>{HR_PAYROLL_TEXT.subtitle}</p>
        </div>

        <button type="button" className={classNames.runBtn}>
          <span className={classNames.runBtnPlus} aria-hidden="true">
            +
          </span>
          {HR_PAYROLL_TEXT.runPayroll}
        </button>
      </header>

      <div className={classNames.statsGrid}>
        {HR_PAYROLL_STATS.map((stat) => (
          <article
            key={stat.id}
            className={`${classNames.statCard} ${getStatToneClassName(
              stat.tone,
              classNames,
            )}`}
          >
            <div className={classNames.statTop}>
              <p className={classNames.statLabel}>{stat.label}</p>
              <span className={getTrendClassName(stat.direction, classNames)}>
                <span aria-hidden="true">
                  {stat.direction === "up" ? "↑" : "↓"}
                </span>
                {stat.change}
              </span>
            </div>
            <p className={classNames.statValue}>{stat.value}</p>
          </article>
        ))}
      </div>

      <section
        ref={tableCardRef}
        className={classNames.tableCard}
        aria-labelledby="hr-payroll-table-title"
      >
        <header className={classNames.tableHeader}>
          <h2 id="hr-payroll-table-title" className={classNames.tableTitle}>
            {HR_PAYROLL_TEXT.tableTitle}
          </h2>

          <div className={classNames.tableActions}>
            <div
              className={classNames.tabs}
              role="tablist"
              aria-label={HR_PAYROLL_TEXT.statusFilterAriaLabel}
            >
              {HR_PAYROLL_STATUS_TABS.map((tab) => (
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

            <label className={classNames.searchWrap}>
              <span className={classNames.searchIcon} aria-hidden="true">
                <SearchIcon />
              </span>
              <input
                type="search"
                className={classNames.searchInput}
                placeholder={HR_PAYROLL_TEXT.searchPlaceholder}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label={HR_PAYROLL_TEXT.searchAriaLabel}
              />
            </label>

            <button type="button" className={classNames.downloadBtn}>
              {HR_PAYROLL_TEXT.downloadReport}
            </button>

            <select
              className={classNames.monthSelect}
              value={month}
              onChange={(event) => setMonth(event.target.value)}
              aria-label={HR_PAYROLL_TEXT.monthAriaLabel}
            >
              {HR_PAYROLL_MONTHS.map((option) => (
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
                {HR_PAYROLL_COLUMNS.map((column) => (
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
              {visibleRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={HR_PAYROLL_COLUMNS.length}
                    className={classNames.empty}
                  >
                    {HR_PAYROLL_TEXT.emptyState}
                  </td>
                </tr>
              ) : (
                visibleRows.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <div className={classNames.person}>
                        <span className={classNames.avatar} aria-hidden="true">
                          {row.initials}
                        </span>
                        <p className={classNames.name}>{row.name}</p>
                      </div>
                    </td>
                    <td>{row.department}</td>
                    <td>{row.basic}</td>
                    <td>{row.allowances}</td>
                    <td>{row.deductions}</td>
                    <td>
                      <span className={classNames.netPay}>{row.netPay}</span>
                    </td>
                    <td>
                      <div className={classNames.dropdown}>
                        <button
                          type="button"
                          className={getStatusClassName(row.status, classNames)}
                          aria-haspopup="listbox"
                          aria-expanded={openRowId === row.id}
                          aria-label={`${HR_PAYROLL_TEXT.statusAriaPrefix} ${row.name}`}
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
                            {HR_PAYROLL_STATUS_OPTIONS.map((option) => (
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

export default HrPayroll;
