"use client";

import { useState } from "react";
import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";
import {
  NEW_PRODUCT_INITIAL_FORM,
  PRODUCT_CATEGORIES,
} from "@/utils/staticData";
import { NEW_PRODUCT_TEXT } from "@/utils/variables";
import {
  newProductClassNames as classNames,
  newProductCss,
  newProductStyles as styles,
} from "./style";

const NewProduct = ({ onCancel, onCreate }) => {
  const [form, setForm] = useState(NEW_PRODUCT_INITIAL_FORM);

  const updateField = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onCreate?.(form);
  };

  return (
    <section className={classNames.content} style={styles.root}>
      <style>{newProductCss}</style>

      <PageBreadcrumb
        items={[
          { label: NEW_PRODUCT_TEXT.breadcrumbDashboard, option: "dashboard" },
          { label: NEW_PRODUCT_TEXT.breadcrumbProducts, onClick: onCancel },
          { label: NEW_PRODUCT_TEXT.breadcrumbCurrent },
        ]}
        onBack={onCancel}
        backLabel={NEW_PRODUCT_TEXT.backLabel}
      />

      <header style={styles.titleBlock}>
        <h1 style={styles.heading}>{NEW_PRODUCT_TEXT.heading}</h1>
        <p style={styles.copy}>{NEW_PRODUCT_TEXT.copy}</p>
      </header>

      <form onSubmit={handleSubmit}>
        <div className="new-product-layout" style={styles.layout}>
          <section style={styles.card} aria-labelledby="product-info-title">
            <h2 id="product-info-title" style={styles.cardTitle}>
              {NEW_PRODUCT_TEXT.infoTitle}
            </h2>
            <p style={styles.cardSubtitle}>
              {NEW_PRODUCT_TEXT.infoSubtitle}
            </p>

            <div style={styles.formStack}>
              <label style={styles.field}>
                <span style={styles.label}>Name</span>
                <input
                  className={classNames.input}
                  type="text"
                  name="name"
                  placeholder="Product name"
                  value={form.name}
                  onChange={updateField("name")}
                  required
                />
              </label>

              <label style={styles.field}>
                <span style={styles.label}>Description</span>
                <textarea
                  className={classNames.textarea}
                  name="description"
                  placeholder="Product description"
                  value={form.description}
                  onChange={updateField("description")}
                  rows={5}
                />
              </label>

              <div style={styles.row}>
                <label style={styles.field}>
                  <span style={styles.label}>Price ($)</span>
                  <input
                    className={classNames.input}
                    type="number"
                    name="price"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={form.price}
                    onChange={updateField("price")}
                    required
                  />
                </label>

                <label style={styles.field}>
                  <span style={styles.label}>Stock</span>
                  <input
                    className={classNames.input}
                    type="number"
                    name="stock"
                    min="0"
                    step="1"
                    placeholder="0"
                    value={form.stock}
                    onChange={updateField("stock")}
                    required
                  />
                </label>
              </div>
            </div>
          </section>

          <aside style={styles.sideStack}>
            <section style={styles.card} aria-labelledby="organization-title">
              <h2 id="organization-title" style={styles.cardTitle}>
                Organization
              </h2>

              <div style={styles.formStack}>
                <label style={styles.field}>
                  <span style={styles.label}>Category</span>
                  <select
                    className={classNames.select}
                    name="category"
                    value={form.category}
                    onChange={updateField("category")}
                    required
                  >
                    <option value="" disabled>
                      Select category
                    </option>
                    {PRODUCT_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </label>

                <label style={styles.field}>
                  <span style={styles.label}>Status</span>
                  <select
                    className={classNames.select}
                    name="status"
                    value={form.status}
                    onChange={updateField("status")}
                  >
                    <option value="Draft">Draft</option>
                    <option value="Active">Active</option>
                    <option value="Archived">Archived</option>
                  </select>
                </label>
              </div>
            </section>

            <div style={styles.actions}>
              <button type="submit" className={classNames.createBtn}>
                Create Product
              </button>
              <button
                type="button"
                className={classNames.cancelBtn}
                onClick={onCancel}
              >
                Cancel
              </button>
            </div>
          </aside>
        </div>
      </form>
    </section>
  );
};

export default NewProduct;
