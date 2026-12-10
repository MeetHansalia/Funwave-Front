"use client";

import { useDispatch } from "react-redux";
import { setSelectedOption } from "@/redux/Sidebar/slice";
import { ChevronIcon } from "./icons";
import {
  pageBreadcrumbClassNames as classNames,
  pageBreadcrumbCss,
  pageBreadcrumbStyles as styles,
} from "./style";

const PageBreadcrumb = ({ items = [], onBack, backLabel = "Go back" }) => {
  const dispatch = useDispatch();

  if (!items.length) return null;

  const handleItem = (item) => {
    if (typeof item.onClick === "function") {
      item.onClick();
      return;
    }
    if (item.option) {
      dispatch(setSelectedOption(item.option));
    }
  };

  const handleBack = () => {
    if (typeof onBack === "function") {
      onBack();
      return;
    }

    const previous = [...items]
      .reverse()
      .find((item, index) => index > 0 && (item.onClick || item.option));

    if (previous) {
      handleItem(previous);
      return;
    }

    dispatch(setSelectedOption("dashboard"));
  };

  return (
    <nav style={styles.root} aria-label="Breadcrumb">
      <style>{pageBreadcrumbCss}</style>

      <button
        type="button"
        className={classNames.backBtn}
        aria-label={backLabel}
        onClick={handleBack}
      >
        <ChevronIcon direction="left" />
      </button>

      <div style={styles.trail}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isClickable = !isLast && (item.onClick || item.option);

          return (
            <span key={`${item.label}-${index}`} style={{ display: "contents" }}>
              {index > 0 ? (
                <span style={styles.sep} aria-hidden="true">
                  <ChevronIcon direction="right" />
                </span>
              ) : null}

              {isClickable ? (
                <button
                  type="button"
                  className={classNames.link}
                  onClick={() => handleItem(item)}
                >
                  {item.label}
                </button>
              ) : (
                <span style={isLast ? styles.current : undefined}>
                  {item.label}
                </span>
              )}
            </span>
          );
        })}
      </div>
    </nav>
  );
};

export default PageBreadcrumb;
