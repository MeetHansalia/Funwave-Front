"use client";

import { logout } from "@/app/actions/auth";
import { BoltIcon } from "@/assets/svgs";
import { SIDEBAR_SECTIONS } from "@/constants/sidebar";
import { newOrderPageOpen } from "@/redux/Header/slice";
import {
    setSelectedOption,
    toggleSection,
    toggleSidebar,
} from "@/redux/Sidebar/slice";
import { useDispatch, useSelector } from "react-redux";
import {
    ChevronLeftIcon,
    ChevronRightIcon,
    LogoutNavIcon,
    SIDEBAR_ICONS,
} from "./icons";

function getInitials(name = "") {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "FW";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function formatDisplayName(name = "") {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "User";
    if (parts.length === 1) return parts[0];
    return `${parts[0]} ${parts[1][0]}.`;
}

const DashboardSidebar = ({
    role = "admin",
    name = "",
}) => {
    const dispatch = useDispatch();
    const { selectedOption, collapsed, openSections } = useSelector(
        (state) => state.sidebarApiSlice,
    );

    const initials = getInitials(name);
    const displayName = formatDisplayName(name);
    const roleLabel = String(role).toUpperCase();
    const roleDisplay =
      String(role).charAt(0).toUpperCase() + String(role).slice(1);

    return (
        <aside
            className={`dash-sidebar${collapsed ? " is-collapsed" : ""}`}
            aria-label="Dashboard navigation"
        >
            <div className="dash-sidebar-brand">
                <span className="dash-sidebar-mark" aria-hidden="true">
                    <BoltIcon />
                </span>
                <div className="dash-sidebar-brand-text">
                    <p className="dash-sidebar-brand-title">Funwave</p>
                    <p className="dash-sidebar-brand-subtitle">{roleLabel}</p>
                </div>
            </div>

            <nav className="dash-sidebar-nav">
                {SIDEBAR_SECTIONS.map((section) => {
                    const isCollapsible = Boolean(section.collapsible && section.title);
                    const isOpen =
                        !isCollapsible || openSections.includes(section.id);

                    return (
                        <div
                            key={section.id}
                            className={`dash-sidebar-section${section.divider ? " has-divider" : ""}${isCollapsible ? " is-collapsible" : ""
                                }${isOpen ? " is-open" : " is-closed"}`}
                        >
                            {isCollapsible ? (
                                <button
                                    type="button"
                                    className="dash-sidebar-section-toggle"
                                    aria-expanded={isOpen}
                                    onClick={() => dispatch(toggleSection(section.id))}
                                >
                                    <span className="dash-sidebar-section-title">
                                        {section.title}
                                    </span>
                                    <span className="dash-sidebar-section-chevron" aria-hidden="true">
                                        <ChevronRightIcon />
                                    </span>
                                </button>
                            ) : section.title ? (
                                <p className="dash-sidebar-section-title">{section.title}</p>
                            ) : null}

                            <ul className="dash-sidebar-list">
                                {section.items.map((item) => {
                                    const Icon = SIDEBAR_ICONS[item.icon];
                                    const isActive = selectedOption === item.id;

                                    return (
                                        <li key={item.id}>
                                            <button
                                                type="button"
                                                className={`dash-sidebar-item${isActive ? " is-active" : ""}`}
                                                aria-current={isActive ? "page" : undefined}
                                                title={item.label}
                                                onClick={() => {
                                                    dispatch(newOrderPageOpen(false));
                                                    dispatch(setSelectedOption(item.id));
                                                }}
                                            >
                                                <span className="dash-sidebar-item-icon">
                                                    {Icon ? <Icon /> : null}
                                                </span>
                                                <span className="dash-sidebar-item-label">
                                                    {item.label}
                                                </span>
                                                {item.badge != null ? (
                                                    <span className="dash-sidebar-badge">{item.badge}</span>
                                                ) : null}
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    );
                })}
            </nav>

            <div className="dash-sidebar-footer">
                <div className="dash-sidebar-user">
                    <span className="dash-sidebar-user-avatar" aria-hidden="true">
                        {initials}
                    </span>
                    <div className="dash-sidebar-user-text">
                        <p className="dash-sidebar-user-name">{displayName}</p>
                        <p className="dash-sidebar-user-role">{roleDisplay}</p>
                    </div>
                    <form action={logout} className="dash-sidebar-logout-form">
                        <button
                            type="submit"
                            className="dash-sidebar-logout"
                            title="Sign out"
                            aria-label="Sign out"
                        >
                            <LogoutNavIcon />
                        </button>
                    </form>
                </div>
            </div>

            <button
                type="button"
                className="dash-sidebar-toggle"
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                onClick={() => dispatch(toggleSidebar())}
            >
                <ChevronLeftIcon />
            </button>
        </aside>
    );
}

export default DashboardSidebar;
