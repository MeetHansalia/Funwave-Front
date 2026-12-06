"use client";

import { ThemeToggle } from "@/app/components/theme-toggle";
import { logout } from "@/app/actions/auth";
import { BellIcon, PaletteIcon, SearchIcon } from "@/assets/svgs";
import { toggleCustomiseOpen } from "@/redux/Customise/slice";
import { useDispatch, useSelector } from "react-redux";

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "FW";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export default function DashboardHeader({
  name = "",
  email = "",
}) {
  const initials = getInitials(name);
  const dispatch = useDispatch();
  const isCustomiseOpen = useSelector(
    (state) => state.customiseApiSlice.isOpen,
  );

  return (
    <header className="dash-topbar">
      <div className="dash-topbar-search">
        <label className="dash-topbar-search-field" htmlFor="dash-search">
          <span className="dash-topbar-search-icon">
            <SearchIcon />
          </span>
          <input
            id="dash-search"
            type="text"
            placeholder="Search anything..."
            autoComplete="off"
          />
          <kbd className="dash-topbar-shortcut">⌘K</kbd>
        </label>
      </div>

      <div className="dash-topbar-actions">
        <button type="button" className="dash-topbar-cta">
          + New Order
        </button>

        <div className="dash-topbar-actions-divider" aria-hidden="true" />

        <div className="dash-topbar-tools">
          <ThemeToggle className="dash-topbar-icon-btn" />

          <button
            type="button"
            className={`dash-topbar-icon-btn${isCustomiseOpen ? " is-active" : ""}`}
            aria-label="Customize"
            title="Customize"
            aria-pressed={isCustomiseOpen}
            onClick={() => dispatch(toggleCustomiseOpen())}
          >
            <PaletteIcon />
          </button>

          <button
            type="button"
            className="dash-topbar-icon-btn dash-topbar-bell"
            aria-label="Notifications"
            title="Notifications"
          >
            <BellIcon />
            <span className="dash-topbar-bell-dot" aria-hidden="true" />
          </button>

          <form action={logout} className="dash-topbar-avatar-form">
            <button
              type="submit"
              className="dash-topbar-avatar"
              title={email ? `Sign out (${email})` : "Sign out"}
              aria-label={`Sign out${name ? ` ${name}` : ""}`}
            >
              {initials}
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
