"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";
import { setSelectedOption } from "@/redux/Sidebar/slice";
import {
  NEW_ORDER_INITIAL_FORM,
  ORDER_STATUSES,
} from "@/utils/staticData";
import { NEW_ORDER_TEXT } from "@/utils/variables";
import {
  newOrderClassNames as classNames,
  newOrderCss,
  newOrderStyles as styles,
} from "./style";

const NewOrder = ({ onCancel, onCreate }) => {
  const dispatch = useDispatch();
  const [form, setForm] = useState(NEW_ORDER_INITIAL_FORM);

  const updateField = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const navigateAway = (option) => {
    onCancel?.();
    if (option) dispatch(setSelectedOption(option));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onCreate?.(form);
  };

  return (
    <section className={classNames.content} style={styles.root}>
      <style>{newOrderCss}</style>

      <PageBreadcrumb
        items={[
          { label: NEW_ORDER_TEXT.breadcrumbDashboard, onClick: () => navigateAway("dashboard") },
          { label: NEW_ORDER_TEXT.breadcrumbOrders, onClick: () => navigateAway("orders") },
          { label: NEW_ORDER_TEXT.breadcrumbCurrent },
        ]}
        onBack={() => navigateAway("orders")}
        backLabel={NEW_ORDER_TEXT.backLabel}
      />

      <header style={styles.titleBlock}>
        <h1 style={styles.heading}>{NEW_ORDER_TEXT.heading}</h1>
        <p style={styles.copy}>{NEW_ORDER_TEXT.copy}</p>
      </header>

      <form onSubmit={handleSubmit}>
        <section style={styles.card} aria-labelledby="order-details-title">
          <h2 id="order-details-title" style={styles.cardTitle}>
            Order Details
          </h2>
          <p style={styles.cardSubtitle}>
            Fill in the information below to create a new order
          </p>

          <div style={styles.formStack}>
            <label style={styles.field}>
              <span style={styles.label}>Customer Name</span>
              <input
                className={classNames.input}
                type="text"
                name="customerName"
                placeholder="e.g. Emma Wilson"
                value={form.customerName}
                onChange={updateField("customerName")}
                required
              />
            </label>

            <label style={styles.field}>
              <span style={styles.label}>Customer Email</span>
              <input
                className={classNames.input}
                type="email"
                name="customerEmail"
                placeholder="e.g. emma@example.com"
                value={form.customerEmail}
                onChange={updateField("customerEmail")}
                required
              />
            </label>

            <label style={styles.field}>
              <span style={styles.label}>Product Name</span>
              <input
                className={classNames.input}
                type="text"
                name="productName"
                placeholder="e.g. Pro Dashboard License"
                value={form.productName}
                onChange={updateField("productName")}
                required
              />
            </label>

            <label style={styles.field}>
              <span style={styles.label}>Amount</span>
              <input
                className={classNames.input}
                type="number"
                name="amount"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={form.amount}
                onChange={updateField("amount")}
                required
              />
            </label>

            <label style={styles.field}>
              <span style={styles.label}>Status</span>
              <select
                className={classNames.select}
                name="status"
                value={form.status}
                onChange={updateField("status")}
              >
                {ORDER_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>

            <div style={styles.actions}>
              <button type="submit" className={classNames.createBtn}>
                Create Order
              </button>
              <button
                type="button"
                className={classNames.cancelBtn}
                onClick={onCancel}
              >
                Cancel
              </button>
            </div>
          </div>
        </section>
      </form>
    </section>
  );
};

export default NewOrder;
