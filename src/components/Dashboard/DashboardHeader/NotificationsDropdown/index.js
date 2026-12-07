"use client";

import { useState } from "react";
import { DoubleCheckIcon, NOTIFICATION_ICONS } from "./icons";
import {
  notificationsDropdownClassNames as classNames,
  notificationsDropdownCss,
  notificationsDropdownStyles as styles,
} from "./style";

const INITIAL_NOTIFICATIONS = [
  {
    id: "n-1",
    title: "New order received",
    detail: "Emma Wilson placed order #4521 for $299",
    time: "2 min ago",
    icon: "cart",
    color: "#0099f5",
    unread: true,
  },
  {
    id: "n-2",
    title: "Payment processed",
    detail: "Payment of $1,499 from Sofia Garcia confirmed",
    time: "15 min ago",
    icon: "card",
    color: "#009294",
    unread: true,
  },
  {
    id: "n-3",
    title: "New review",
    detail: 'James Chen left a 5-star review: "Amazing!"',
    time: "1 hour ago",
    icon: "star",
    color: "#d48e00",
    unread: true,
  },
  {
    id: "n-4",
    title: "Order shipped",
    detail: "Order #4518 has been shipped to customer",
    time: "2 hours ago",
    icon: "truck",
    color: "#a95cbb",
    unread: false,
  },
  {
    id: "n-5",
    title: "New customer",
    detail: "Alex Rivera created a new account",
    time: "3 hours ago",
    icon: "user",
    color: "#22c55e",
    unread: true,
  },
];

const NotificationsDropdown = () => {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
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
        >
          View all notifications
        </button>
      </div>
    </div>
  );
};

export default NotificationsDropdown;
