"use client";

import { useEffect, useRef } from "react";
import { ThemeToggle } from "@/app/components/theme-toggle";
import { logout } from "@/app/actions/auth";
import { BellIcon, PaletteIcon, SearchIcon } from "@/assets/svgs";
import { toggleCustomiseOpen } from "@/redux/Customise/slice";
import { useDispatch, useSelector } from "react-redux";
import { newOrderPageOpen, notificationsToggle } from "@/redux/Header/slice";
import { setSectionOpen, setSelectedOption } from "@/redux/Sidebar/slice";
import NotificationsDropdown from "./NotificationsDropdown";

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "FW";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export default function DashboardHeader({ name = "", email = "" }) {
  const initials = getInitials(name);
  const dispatch = useDispatch();
  const notificationsRef = useRef(null);
  const isCustomiseOpen = useSelector(
    (state) => state.customiseApiSlice.isOpen,
  );
  const isNotificationsOpen = useSelector(
    (state) => state.headerApiSlice.notifications,
  );
  useEffect(() => {
    if (!isNotificationsOpen) return undefined;

    const handlePointerDown = (event) => {
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target)
      ) {
        dispatch(notificationsToggle(false));
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        dispatch(notificationsToggle(false));
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [dispatch, isNotificationsOpen]);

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
        <button
          type="button"
          className="dash-topbar-cta"
          onClick={() => {
            dispatch(setSectionOpen({ sectionId: "commerce", open: true }));
            dispatch(setSelectedOption("orders"));
            dispatch(newOrderPageOpen(true));
          }}
        >
          <span className="dash-topbar-cta-plus" aria-hidden="true">
            +
          </span>
          New Order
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

          <div className="dash-topbar-notifications" ref={notificationsRef}>
            <button
              type="button"
              className={`dash-topbar-icon-btn dash-topbar-bell${isNotificationsOpen ? " is-active" : ""}`}
              aria-label="Notifications"
              title="Notifications"
              aria-expanded={isNotificationsOpen}
              aria-haspopup="dialog"
              onClick={() =>
                dispatch(notificationsToggle(!isNotificationsOpen))
              }
            >
              <BellIcon />
              <span className="dash-topbar-bell-dot" aria-hidden="true" />
            </button>

            {isNotificationsOpen ? <NotificationsDropdown /> : null}
          </div>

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
