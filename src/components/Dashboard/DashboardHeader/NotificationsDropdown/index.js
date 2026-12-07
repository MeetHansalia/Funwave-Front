"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { NOTIFICATIONS } from "@/constants/notifications";
import { notificationsToggle } from "@/redux/Header/slice";
import { setSelectedOption } from "@/redux/Sidebar/slice";
import {
  DoubleCheckIcon,
  NOTIFICATION_ICONS,
} from "@/components/System/Notifications/icons";
import {
  notificationsDropdownClassNames as classNames,
  notificationsDropdownCss,
  notificationsDropdownStyles as styles,
} from "./style";

const NotificationsDropdown = () => {
  const dispatch = useDispatch();
  const [notifications, setNotifications] = useState(
    () => NOTIFICATIONS.slice(0, 5),
  );
  const unreadCount = notifications.filter((item) => item.unread).length;

  const handleMarkAllRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, unread: false })),
    );
  };

  const handleItemClick = (id) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, unread: false } : item,
      ),
    );
  };

  const handleViewAll = () => {
    dispatch(setSelectedOption("notifications"));
    dispatch(notificationsToggle(false));
  };

  return (
    <div
      className={classNames.panel}
      style={styles.panel}
      role="dialog"
      aria-label="Notifications"
      aria-modal="false"
    >
      <style>{notificationsDropdownCss}</style>

      <div className={classNames.header} style={styles.header}>
        <div style={styles.titleRow}>
          <h2 style={styles.title}>Notifications</h2>
          {unreadCount > 0 ? (
            <span
              className={classNames.badge}
              aria-label={`${unreadCount} unread`}
            >
              {unreadCount}
            </span>
          ) : null}
        </div>
        <button
          type="button"
          className={classNames.markAll}
          style={styles.markAll}
          onClick={handleMarkAllRead}
          disabled={unreadCount === 0}
        >
          <DoubleCheckIcon />
          Mark all read
        </button>
      </div>

      <ul className={classNames.list} style={styles.list}>
        {notifications.map((item) => {
          const Icon = NOTIFICATION_ICONS[item.icon] || NOTIFICATION_ICONS.cart;

          return (
            <li key={item.id}>
              <button
                type="button"
                className={`${classNames.item}${item.unread ? "" : " is-read"}`}
                onClick={() => handleItemClick(item.id)}
              >
                <span
                  className={classNames.icon}
                  style={{
                    background: `color-mix(in srgb, ${item.color} 16%, transparent)`,
                    borderColor: `color-mix(in srgb, ${item.color} 28%, transparent)`,
                    color: item.color,
                  }}
                >
                  <Icon color={item.color} />
                </span>
                <div style={styles.itemBody}>
                  <p className={classNames.itemTitle} style={styles.itemTitle}>
                    {item.title}
                  </p>
                  <p
                    className={classNames.itemDetail}
                    style={styles.itemDetail}
                  >
                    {item.detail}
                  </p>
                  <p className={classNames.itemTime} style={styles.itemTime}>
                    {item.time}
                  </p>
                </div>
                {item.unread ? (
                  <span style={styles.unreadDot} aria-hidden="true" />
                ) : (
                  <span style={{ ...styles.unreadDot, visibility: "hidden" }} />
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <div className={classNames.footer} style={styles.footer}>
        <button
          type="button"
          className={classNames.viewAll}
          style={styles.viewAll}
          onClick={handleViewAll}
        >
          View all notifications
        </button>
      </div>
    </div>
  );
};

export default NotificationsDropdown;
