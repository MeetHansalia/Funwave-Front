"use client";

import { useMemo, useState } from "react";
import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";
import { NOTIFICATIONS } from "@/constants/notifications";
import { DoubleCheckIcon, NOTIFICATION_ICONS } from "./icons";
import {
  notificationsClassNames as classNames,
  notificationsCss,
  notificationsStyles as styles,
} from "./style";

const Notifications = ({ title, description }) => {
  const heading = title || "Notifications";
  const [filter, setFilter] = useState("all");
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const unreadCount = useMemo(
    () => notifications.filter((item) => item.unread).length,
    [notifications],
  );

  const visibleNotifications = useMemo(() => {
    if (filter === "unread") {
      return notifications.filter((item) => item.unread);
    }
    return notifications;
  }, [filter, notifications]);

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
    <section className={classNames.content} style={styles.root}>
      <style>{notificationsCss}</style>

      <PageBreadcrumb
        items={[
          { label: "Dashboard", option: "dashboard" },
          { label: heading },
        ]}
        backLabel="Back to dashboard"
      />

      <header>
        <h1 style={styles.heading}>{heading}</h1>
        {description ? <p style={styles.copy}>{description}</p> : null}
      </header>

      <div style={styles.toolbar}>
        <div style={styles.filters} role="tablist" aria-label="Filter notifications">
          <button
            type="button"
            role="tab"
            aria-selected={filter === "all"}
            className={`${classNames.filterBtn}${filter === "all" ? " is-active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "unread"}
            className={`${classNames.filterBtn}${filter === "unread" ? " is-active" : ""}`}
            onClick={() => setFilter("unread")}
          >
            Unread{unreadCount > 0 ? ` (${unreadCount})` : ""}
          </button>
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

      <div style={styles.panel}>
        {visibleNotifications.length === 0 ? (
          <p style={styles.empty}>No notifications to show.</p>
        ) : (
          <ul style={styles.list}>
            {visibleNotifications.map((item) => {
              const Icon =
                NOTIFICATION_ICONS[item.icon] || NOTIFICATION_ICONS.cart;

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
                      <p style={styles.itemTitle}>{item.title}</p>
                      <p style={styles.itemDetail}>{item.detail}</p>
                      <p style={styles.itemTime}>{item.time}</p>
                    </div>
                    {item.unread ? (
                      <span style={styles.unreadDot} aria-hidden="true" />
                    ) : (
                      <span
                        style={{ ...styles.unreadDot, visibility: "hidden" }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
};

export default Notifications;
