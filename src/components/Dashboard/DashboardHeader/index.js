"use client";

import { useEffect, useRef } from "react";
import { ThemeToggle } from "@/app/components/theme-toggle";
import { BellIcon, PaletteIcon, SearchIcon } from "@/assets/svgs";
import { toggleCustomiseOpen } from "@/redux/Customise/slice";
import { useDispatch, useSelector } from "react-redux";
import { newOrderPageOpen, notificationsToggle } from "@/redux/Header/slice";
import { canAccessSidebarOption } from "@/lib/roleAccess";
import { setSectionOpen, setSelectedOption } from "@/redux/Sidebar/slice";
import AvatarMenu from "./AvatarMenu";
import NotificationsDropdown from "./NotificationsDropdown";

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "FW";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export default function DashboardHeader({
  role = "admin",
  name = "",
  email = "",
}) {
  const canCreateOrder =
    canAccessSidebarOption(role, "orders") ||
    canAccessSidebarOption(role, "products");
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
        {canCreateOrder ? (
          <>
            <button
              type="button"
              className="dash-topbar-cta"
              onClick={() => {
                const canOrders = canAccessSidebarOption(role, "orders");
                const canAddProduct = canAccessSidebarOption(
                  role,
                  "add-product",
                );
                dispatch(setSectionOpen({ sectionId: "commerce", open: true }));
                if (canOrders) {
                  dispatch(setSelectedOption("orders"));
                  dispatch(newOrderPageOpen(true));
                } else if (canAddProduct) {
                  dispatch(setSelectedOption("add-product"));
                } else {
                  dispatch(setSelectedOption("products"));
                }
              }}
            >
              <span className="dash-topbar-cta-plus" aria-hidden="true">
                +
              </span>
              {canAccessSidebarOption(role, "orders")
                ? "New Order"
                : "Add Product"}
            </button>

            <div className="dash-topbar-actions-divider" aria-hidden="true" />
          </>
        ) : null}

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

          <AvatarMenu initials={initials} name={name} email={email} />
        </div>
      </div>
    </header>
  );
}
