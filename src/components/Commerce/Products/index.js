"use client";

import { useMemo, useState } from "react";
import {
  PRODUCTS,
  PRODUCT_STATUS_STYLES,
  PRODUCT_STATUS_TABS,
} from "@/utils/staticData";
import { PRODUCTS_SUBTITLE } from "@/utils/variables";
import {
  ChevronIcon,
  ColumnsIcon,
  ExportIcon,
  MoreIcon,
  PlusIcon,
  PRODUCT_ICONS,
  SearchIcon,
  ViewsIcon,
} from "./icons";
import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";
import NewProduct from "./NewProduct";
import {
  productsClassNames as classNames,
  productsCss,
  productsStyles as styles,
} from "./style";

const formatPrice = (value) => {
  const amount = Number(value);
  if (Number.isNaN(amount)) return "$0.00";
  return `$${amount.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

const formatCreatedDate = () => {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(new Date());
};

const Products = ({ title, description }) => {
  const heading = title || "Products";
  const subtitle = description || PRODUCTS_SUBTITLE;

  const [view, setView] = useState("list");
  const [products, setProducts] = useState(PRODUCTS);
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesStatus =
        statusFilter === "all" ||
        product.status.toLowerCase() === statusFilter;

      if (!matchesStatus) return false;
      if (!normalizedQuery) return true;

      return (
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [products, query, statusFilter]);

  const total = filteredProducts.length;
  const pageCount = Math.max(1, Math.ceil(total / rowsPerPage));
  const currentPage = Math.min(page, pageCount);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const pageItems = filteredProducts.slice(
    startIndex,
    startIndex + rowsPerPage,
  );
  const showingFrom = total === 0 ? 0 : startIndex + 1;
  const showingTo = Math.min(startIndex + rowsPerPage, total);

  const handleStatusChange = (nextStatus) => {
    setStatusFilter(nextStatus);
    setPage(1);
  };

  const handleRowsChange = (event) => {
    setRowsPerPage(Number(event.target.value));
    setPage(1);
  };

  const handleCreateProduct = (form) => {
    const nextProduct = {
      id: `prod-${Date.now()}`,
      name: form.name.trim(),
      description: form.description.trim() || "No description provided",
      category: form.category,
      status: form.status,
      stock: Number(form.stock) || 0,
      price: formatPrice(form.price),
      created: formatCreatedDate(),
      icon: "layout",
      color: "var(--accent)",
    };

    setProducts((prev) => [nextProduct, ...prev]);
    setStatusFilter("all");
    setQuery("");
    setPage(1);
    setView("list");
  };

  if (view === "create") {
    return (
      <NewProduct
        onCancel={() => setView("list")}
        onCreate={handleCreateProduct}
      />
    );
  }

  return (
    <section className={classNames.content} style={styles.root}>
      <style>{productsCss}</style>

      <PageBreadcrumb
        items={[
          { label: "Dashboard", option: "dashboard" },
          { label: "Products" },
        ]}
        backLabel="Back to dashboard"
      />

      <header style={styles.header}>
        <div style={styles.titleBlock}>
          <h1 style={styles.heading}>{heading}</h1>
          <p style={styles.copy}>{subtitle}</p>
        </div>
        <button
          type="button"
          className={classNames.addBtn}
          onClick={() => setView("create")}
        >
          <PlusIcon />
          Add Product
        </button>
      </header>

      <div style={styles.toolbar}>
        <div style={styles.tabs} role="tablist" aria-label="Product status">
          {PRODUCT_STATUS_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={statusFilter === tab.id}
              className={`${classNames.tab}${statusFilter === tab.id ? " is-active" : ""}`}
              onClick={() => handleStatusChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="products-tools-row" style={styles.tools}>
          <label style={styles.search}>
            <SearchIcon />
            <input
              style={styles.searchInput}
              type="search"
              placeholder="Search products..."
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
            />
          </label>

          <button type="button" className={classNames.toolBtn}>
            <PlusIcon />
            Category
          </button>
          <button type="button" className={classNames.toolBtn}>
            <ViewsIcon />
            Views
          </button>
          <button type="button" className={classNames.toolBtn}>
            <ColumnsIcon />
            Columns
          </button>
          <button type="button" className={classNames.toolBtn}>
            <ExportIcon />
            Export
          </button>
        </div>
      </div>

      <div style={styles.panel}>
        <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th className={classNames.th}>Product</th>
                <th className={classNames.th}>Category</th>
                <th className={classNames.th}>Status</th>
                <th className={classNames.th}>Stock</th>
                <th className={classNames.th}>Price</th>
                <th className={classNames.th}>Created</th>
                <th className={classNames.th} aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {pageItems.length === 0 ? (
                <tr>
                  <td
                    className={classNames.td}
                    colSpan={7}
                    style={{ textAlign: "center", color: "var(--label)" }}
                  >
                    No products found.
                  </td>
                </tr>
              ) : (
                pageItems.map((product) => {
                  const Icon =
                    PRODUCT_ICONS[product.icon] || PRODUCT_ICONS.layout;
                  const statusStyle =
                    PRODUCT_STATUS_STYLES[product.status] ||
                    PRODUCT_STATUS_STYLES.Draft;

                  return (
                    <tr key={product.id}>
                      <td className={classNames.td}>
                        <div style={styles.productCell}>
                          <span
                            className={classNames.icon}
                            style={{
                              background: `color-mix(in srgb, ${product.color} 16%, transparent)`,
                              borderColor: `color-mix(in srgb, ${product.color} 28%, transparent)`,
                              color: product.color,
                            }}
                          >
                            <Icon color={product.color} />
                          </span>
                          <div style={styles.productText}>
                            <p style={styles.productName}>{product.name}</p>
                            <p style={styles.productDesc}>
                              {product.description}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className={classNames.td}>
                        <span className={classNames.category}>
                          {product.category}
                        </span>
                      </td>
                      <td className={classNames.td}>
                        <span
                          className={classNames.status}
                          style={statusStyle}
                        >
                          {product.status}
                        </span>
                      </td>
                      <td className={classNames.td}>{product.stock}</td>
                      <td className={classNames.td}>{product.price}</td>
                      <td className={classNames.td}>{product.created}</td>
                      <td className={classNames.td}>
                        <button
                          type="button"
                          className={classNames.moreBtn}
                          aria-label={`Actions for ${product.name}`}
                        >
                          <MoreIcon />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div style={styles.footer}>
          <p style={styles.footerMeta}>
            Showing {showingFrom}-{showingTo} of {total} results
          </p>

          <div style={styles.footerControls}>
            <label style={styles.rowsLabel}>
              Rows per page
              <select
                className={classNames.rowsSelect}
                value={rowsPerPage}
                onChange={handleRowsChange}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={15}>15</option>
              </select>
            </label>

            <button
              type="button"
              className={classNames.pageBtn}
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage <= 1}
            >
              <ChevronIcon direction="left" />
              Previous
            </button>

            <div style={styles.pageList}>
              {Array.from({ length: pageCount }, (_, index) => {
                const pageNumber = index + 1;
                return (
                  <button
                    key={pageNumber}
                    type="button"
                    className={`${classNames.pageBtn}${currentPage === pageNumber ? " is-active" : ""}`}
                    onClick={() => setPage(pageNumber)}
                  >
                    {pageNumber}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className={classNames.pageBtn}
              onClick={() => setPage((prev) => Math.min(pageCount, prev + 1))}
              disabled={currentPage >= pageCount}
            >
              Next
              <ChevronIcon direction="right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
