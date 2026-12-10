"use client";

import { useDispatch, useSelector } from "react-redux";
import PageBreadcrumb from "@/components/Dashboard/PageBreadcrumb";
import { newOrderPageOpen } from "@/redux/Header/slice";
import NewOrder from "./NewOrder";
import { ordersClassNames as styles } from "./style";

const Orders = ({ title, description, name }) => {
  const dispatch = useDispatch();
  const isNewOrderPageOpen = useSelector(
    (state) => state.headerApiSlice.newOrderPageOpen,
  );
  const heading = title || "Orders";

  const closeNewOrderPage = () => {
    dispatch(newOrderPageOpen(false));
  };

  if (isNewOrderPageOpen) {
    return (
      <NewOrder onCancel={closeNewOrderPage} onCreate={closeNewOrderPage} />
    );
  }

  return (
    <section className={styles.content}>
      <PageBreadcrumb
        items={[
          { label: "Dashboard", option: "dashboard" },
          { label: heading },
        ]}
        backLabel="Back to dashboard"
      />

      <h1>{heading}</h1>
      {description ? <p className={styles.copy}>{description}</p> : null}
      {name ? <p className={styles.welcome}>Welcome back, {name}.</p> : null}
    </section>
  );
};

export default Orders;
