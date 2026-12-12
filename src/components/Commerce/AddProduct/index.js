"use client";

import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { setSelectedOption } from "@/redux/Sidebar/slice";
import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";
import {
  NEW_PRODUCT_INITIAL_FORM,
  PRODUCT_CATEGORIES,
} from "@/utils/staticData";
import { NEW_PRODUCT_TEXT } from "@/utils/variables";
import {
  addProductClassNames as classNames,
  addProductCss,
  addProductStyles as styles,
} from "./style";

const AddProduct = () => {
  const dispatch = useDispatch();
  const [form, setForm] = useState(NEW_PRODUCT_INITIAL_FORM);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const categoryRef = useRef(null);

  const goToProducts = () => {
    dispatch(setSelectedOption("products"));
  };

  const updateField = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const selectCategory = (category) => {
    setForm((prev) => ({ ...prev, category }));
    setIsCategoryOpen(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    goToProducts();
  };

  useEffect(() => {
    if (!isCategoryOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!categoryRef.current?.contains(event.target)) {
        setIsCategoryOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsCategoryOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCategoryOpen]);

  return (
    <section className={classNames.content} style={styles.root}>
      <style>{addProductCss}</style>

      <PageBreadcrumb
        items={[
          { label: NEW_PRODUCT_TEXT.breadcrumbInventory, option: "products" },
          {
            label: NEW_PRODUCT_TEXT.breadcrumbProducts,
            onClick: goToProducts,
          },
          { label: NEW_PRODUCT_TEXT.breadcrumbCurrent },
        ]}
        onBack={goToProducts}
        backLabel={NEW_PRODUCT_TEXT.backLabel}
      />

      <header style={styles.titleBlock}>
        <h1 style={styles.heading}>{NEW_PRODUCT_TEXT.heading}</h1>
        <p style={styles.copy}>{NEW_PRODUCT_TEXT.copy}</p>
      </header>

      <form onSubmit={handleSubmit}>
        <div className="add-product-layout" style={styles.layout}>
          <section style={styles.card} aria-labelledby="product-info-title">
            <h2 id="product-info-title" style={styles.cardTitle}>
              {NEW_PRODUCT_TEXT.infoTitle}
            </h2>
            <p style={styles.cardSubtitle}>{NEW_PRODUCT_TEXT.infoSubtitle}</p>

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
                <div style={styles.field}>
                  <span style={styles.label} id="category-label">
                    Category
                  </span>
                  <div className={classNames.selectWrap} ref={categoryRef}>
                    <button
                      type="button"
                      className={
                        form.category
                          ? classNames.selectTrigger
                          : classNames.selectTriggerPlaceholder
                      }
                      aria-haspopup="listbox"
                      aria-expanded={isCategoryOpen}
                      aria-labelledby="category-label"
                      onClick={() => setIsCategoryOpen((prev) => !prev)}
                    >
                      <span>{form.category || "Select category"}</span>
                      <span
                        className={
                          isCategoryOpen
                            ? classNames.selectChevronOpen
                            : classNames.selectChevron
                        }
                        aria-hidden="true"
                      />
                    </button>

                    <input
                      type="hidden"
                      name="category"
                      value={form.category}
                      required
                    />

                    {isCategoryOpen ? (
                      <div className={classNames.selectMenu} role="listbox">
                        {PRODUCT_CATEGORIES.map((category) => (
                          <button
                            key={category}
                            type="button"
                            role="option"
                            aria-selected={form.category === category}
                            className={
                              form.category === category
                                ? classNames.selectOptionActive
                                : classNames.selectOption
                            }
                            onClick={() => selectCategory(category)}
                          >
                            {category}
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>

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
                onClick={goToProducts}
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

export default AddProduct;
