"use client";

import { useSyncExternalStore } from "react";
import { useDispatch } from "react-redux";
import { applyDocumentTheme } from "@/lib/customise-theme";
import { setCustomiseTheme } from "@/redux/Customise/slice";

function readTheme() {
  if (typeof document === "undefined") return "light";
  const attr = document.documentElement.getAttribute("data-theme");
  return attr === "dark" ? "dark" : "light";
}

function subscribeTheme(onStoreChange) {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  window.addEventListener("storage", onStoreChange);

  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStoreChange);
  };
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        d="M12 2.8v1.8M12 19.4v1.8M4.6 12H2.8M21.2 12h-1.8M5.7 5.7l1.3 1.3M17 17l1.3 1.3M5.7 18.3l1.3-1.3M17 7l1.3-1.3"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 14.2A7.5 7.5 0 119.8 4.5 6.2 6.2 0 0019.5 14.2z"
      />
    </svg>
  );
}

export function ThemeToggle({ className = "theme-toggle" }) {
  const dispatch = useDispatch();
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "light");
  const isDark = theme === "dark";

  function toggleTheme() {
    const next = isDark ? "light" : "dark";
    applyDocumentTheme(next);
    dispatch(setCustomiseTheme(next));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={className}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
