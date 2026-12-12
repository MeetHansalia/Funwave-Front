"use client";

import { useMemo } from "react";
import { useDispatch } from "react-redux";
import { setSelectedOption } from "@/redux/Sidebar/slice";
import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";
import { getProductStockStats, PRODUCTS } from "@/utils/staticData";
import { PRODUCTS_PAGE_TEXT } from "@/utils/variables";
import { ExportIcon, PlusIcon } from "./icons";
import { productsClassNames as classNames, productsCss } from "./style";

const ImportIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TotalProductsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 3 4.5 7.5v9L12 21l7.5-4.5v-9L12 3z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M12 12 4.5 7.5M12 12v9M12 12 19.5 7.5" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

const InStockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="m8.5 12.2 2.4 2.4 4.6-5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const LowStockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 4.5 3.8 19h16.4L12 4.5z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M12 10v4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="12" cy="17" r="1" fill="currentColor" />
  </svg>
);

const OutOfStockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.8" />
    <path d="m9 9 6 6M15 9l-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const Products = () => {
  const dispatch = useDispatch();
  const stats = useMemo(() => getProductStockStats(PRODUCTS), []);

  const statCards = [
    {
      id: "total",
      label: PRODUCTS_PAGE_TEXT.totalProducts,
      value: stats.total,
      iconClass: classNames.iconTotal,
      valueClass: classNames.valueTotal,
      Icon: TotalProductsIcon,
    },
    {
      id: "in-stock",
      label: PRODUCTS_PAGE_TEXT.inStock,
      value: stats.inStock,
      iconClass: classNames.iconInStock,
      valueClass: classNames.valueInStock,
      Icon: InStockIcon,
    },
    {
      id: "low-stock",
      label: PRODUCTS_PAGE_TEXT.lowStock,
      value: stats.lowStock,
      iconClass: classNames.iconLowStock,
      valueClass: classNames.valueLowStock,
      Icon: LowStockIcon,
    },
    {
      id: "out-of-stock",
      label: PRODUCTS_PAGE_TEXT.outOfStock,
      value: stats.outOfStock,
      iconClass: classNames.iconOutOfStock,
      valueClass: classNames.valueOutOfStock,
      Icon: OutOfStockIcon,
    },
  ];

  return (
    <section className={classNames.content}>
      <style>{productsCss}</style>

      <PageBreadcrumb
        items={[
          {
            label: PRODUCTS_PAGE_TEXT.breadcrumbInventory,
            option: "products",
          },
          { label: PRODUCTS_PAGE_TEXT.breadcrumbCurrent },
        ]}
        backLabel={PRODUCTS_PAGE_TEXT.backToInventory}
      />

      <header className={classNames.hero}>
        <div className={classNames.heroRow}>
          <div className={classNames.titleBlock}>
            <h1 className={classNames.heading}>{PRODUCTS_PAGE_TEXT.title}</h1>
            <p className={classNames.copy}>{PRODUCTS_PAGE_TEXT.subtitle}</p>
          </div>

          <div className={classNames.actions}>
            <button type="button" className={classNames.secondaryBtn}>
              <ImportIcon />
              {PRODUCTS_PAGE_TEXT.importButton}
            </button>
            <button type="button" className={classNames.secondaryBtn}>
              <ExportIcon />
              {PRODUCTS_PAGE_TEXT.exportButton}
            </button>
            <button
              type="button"
              className={classNames.addBtn}
              onClick={() => dispatch(setSelectedOption("add-product"))}
            >
              <PlusIcon />
              {PRODUCTS_PAGE_TEXT.addButton}
            </button>
          </div>
        </div>
      </header>

      <div className={classNames.statsGrid}>
        {statCards.map(({ id, label, value, iconClass, valueClass, Icon }) => (
          <article key={id} className={classNames.statCard}>
            <span className={iconClass} aria-hidden="true">
              <Icon />
            </span>
            <div className={classNames.statBody}>
              <p className={classNames.statLabel}>{label}</p>
              <p className={valueClass}>{value}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Products;
