"use client";

import { useState } from "react";
import { ORDER_STATUS_STYLES, RECENT_ORDERS } from "@/utils/staticData";
import { RECENT_ORDERS_SUBTITLE } from "@/utils/variables";
import {
  recentOrdersClassNames as classNames,
  recentOrdersCss,
  recentOrdersStyles as styles,
} from "./style";

const ExternalLinkIcon = () => {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 7h10v10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 17 17 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const RecentOrders = () => {
  const [entered, setEntered] = useState(false);
  const cardClassName = entered
    ? `${classNames.card} is-entered`
    : classNames.card;

  const handleEnterEnd = (event) => {
    if (event.animationName === "odFadeUp") {
      setEntered(true);
    }
  };

  return (
    <section className={cardClassName} onAnimationEnd={handleEnterEnd}>
      <style>{recentOrdersCss}</style>

      <div style={styles.header}>
        <div style={styles.titleBlock}>
          <h2 style={styles.title}>Recent Orders</h2>
          <p style={styles.subtitle}>{RECENT_ORDERS_SUBTITLE}</p>
        </div>
        <a className={classNames.link} href="#orders">
          View all
          <ExternalLinkIcon />
        </a>
      </div>

      <div style={styles.tableWrap}>
        <table className={classNames.table}>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Order ID</th>
              <th>Product</th>
              <th>Status</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {RECENT_ORDERS.map((order) => {
              const statusStyle =
                ORDER_STATUS_STYLES[order.status] || ORDER_STATUS_STYLES.Pending;

              return (
                <tr key={order.id}>
                  <td>
                    <div style={styles.customer}>
                      <span
                        className={classNames.avatar}
                        style={{ background: order.avatarColor }}
                      >
                        {order.initials}
                      </span>
                      <div style={styles.customerCopy}>
                        <p style={styles.customerName}>{order.customer}</p>
                        <p style={styles.customerEmail}>{order.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>{order.id}</td>
                  <td>{order.product}</td>
                  <td>
                    <span className={classNames.badge} style={statusStyle}>
                      {order.status}
                    </span>
                  </td>
                  <td className={classNames.amount}>{order.amount}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default RecentOrders;
