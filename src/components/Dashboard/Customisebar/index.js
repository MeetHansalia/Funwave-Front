"use client";

import {
  CUSTOMISE_COLORS,
  CUSTOMISE_CONTAINERS,
  CUSTOMISE_DEFAULTS,
  CUSTOMISE_DENSITIES,
  CUSTOMISE_DIRECTIONS,
  CUSTOMISE_LAYOUTS,
  CUSTOMISE_THEMES,
} from "@/constants/customise";
import { applyDocumentColor } from "@/lib/customise-theme";
import {
  resetCustomiseDefaults,
  setCustomiseColor,
  setCustomiseContainer,
  setCustomiseDensity,
  setCustomiseDirection,
  setCustomiseLayout,
  setCustomiseOpen,
  setCustomiseTheme,
} from "@/redux/Customise/slice";
import { useDispatch, useSelector } from "react-redux";
import {
  CloseIcon,
  CONTAINER_ICONS,
  DENSITY_ICONS,
  DIRECTION_ICONS,
  LAYOUT_ICONS,
  THEME_ICONS,
} from "./icons";

function applyDocumentTheme(theme) {
  if (typeof document === "undefined") return;

  let next = theme;
  if (theme === "system") {
    next = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem("theme", next);
    localStorage.setItem("customise-theme", theme);
  } catch {
    // ignore storage failures
  }
}

function applyDocumentDirection(direction) {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("dir", direction);
  try {
    localStorage.setItem("direction", direction);
  } catch {
    // ignore storage failures
  }
}

function applyDocumentContainer(container) {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-container", container);
  try {
    localStorage.setItem("container", container);
  } catch {
    // ignore storage failures
  }
}

function applyCustomiseDefaults() {
  applyDocumentTheme(CUSTOMISE_DEFAULTS.theme);
  applyDocumentColor(CUSTOMISE_DEFAULTS.color);
  applyDocumentContainer(CUSTOMISE_DEFAULTS.container);
  applyDocumentDirection(CUSTOMISE_DEFAULTS.direction);

  try {
    localStorage.setItem("customise-theme", CUSTOMISE_DEFAULTS.theme);
    localStorage.setItem("density", CUSTOMISE_DEFAULTS.density);
    localStorage.setItem("layout", CUSTOMISE_DEFAULTS.layout);
  } catch {
    // ignore storage failures
  }
}

export default function Customisebar() {
  const dispatch = useDispatch();
  const { isOpen, theme, color, density, layout, container, direction } =
    useSelector((state) => state.customiseApiSlice);

  function handleResetDefaults() {
    dispatch(resetCustomiseDefaults());
    applyCustomiseDefaults();
  }

  if (!isOpen) return null;

  return (
    <>
      <button
        type="button"
        className="dash-customise-backdrop"
        aria-label="Close customize panel"
        onClick={() => dispatch(setCustomiseOpen(false))}
      />

      <aside className="dash-customise" aria-label="Customize dashboard">
        <div className="dash-customise-header">
          <div>
            <h2 className="dash-customise-title">Customize</h2>
            <p className="dash-customise-subtitle">
              Personalize your dashboard experience.
            </p>
          </div>
          <button
            type="button"
            className="dash-customise-close"
            aria-label="Close"
            onClick={() => dispatch(setCustomiseOpen(false))}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="dash-customise-body">
          <section className="dash-customise-section">
            <h3 className="dash-customise-label">Theme</h3>
            <div className="dash-customise-theme-grid">
              {CUSTOMISE_THEMES.map((item) => {
                const Icon = THEME_ICONS[item.id];
                const isActive = theme === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`dash-customise-choice${isActive ? " is-active" : ""}`}
                    onClick={() => {
                      dispatch(setCustomiseTheme(item.id));
                      applyDocumentTheme(item.id);
                    }}
                  >
                    {Icon ? <Icon /> : null}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="dash-customise-section">
            <h3 className="dash-customise-label">Color</h3>
            <div className="dash-customise-color-grid">
              {CUSTOMISE_COLORS.map((item) => {
                const isActive = color === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`dash-customise-color${isActive ? " is-active" : ""}`}
                    onClick={() => {
                      dispatch(setCustomiseColor(item.id));
                      applyDocumentColor(item.id);
                    }}
                  >
                    <span
                      className="dash-customise-swatch"
                      style={{ background: item.swatch }}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="dash-customise-section">
            <h3 className="dash-customise-label">Density</h3>
            <div className="dash-customise-density-grid">
              {CUSTOMISE_DENSITIES.map((item) => {
                const Icon = DENSITY_ICONS[item.id];
                const isActive = density === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`dash-customise-choice dash-customise-density${isActive ? " is-active" : ""}`}
                    onClick={() => dispatch(setCustomiseDensity(item.id))}
                  >
                    {Icon ? <Icon /> : null}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="dash-customise-section">
            <div className="dash-customise-label-row">
              <h3 className="dash-customise-label">Layout</h3>
              <button type="button" className="dash-customise-link">
                Compare all six
              </button>
            </div>
            <div className="dash-customise-layout-grid">
              {CUSTOMISE_LAYOUTS.map((item) => {
                const Icon = LAYOUT_ICONS[item.id];
                const isActive = layout === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`dash-customise-layout${isActive ? " is-active" : ""}`}
                    onClick={() => dispatch(setCustomiseLayout(item.id))}
                  >
                    <span className="dash-customise-layout-preview">
                      {Icon ? <Icon /> : null}
                    </span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="dash-customise-section">
            <h3 className="dash-customise-label">Container</h3>
            <div className="dash-customise-pair-grid">
              {CUSTOMISE_CONTAINERS.map((item) => {
                const Icon = CONTAINER_ICONS[item.id];
                const isActive = container === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`dash-customise-pair${isActive ? " is-active" : ""}`}
                    onClick={() => {
                      dispatch(setCustomiseContainer(item.id));
                      applyDocumentContainer(item.id);
                    }}
                  >
                    {Icon ? <Icon /> : null}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="dash-customise-section">
            <h3 className="dash-customise-label">Direction</h3>
            <div className="dash-customise-pair-grid">
              {CUSTOMISE_DIRECTIONS.map((item) => {
                const Icon = DIRECTION_ICONS[item.id];
                const isActive = direction === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`dash-customise-pair${isActive ? " is-active" : ""}`}
                    onClick={() => {
                      dispatch(setCustomiseDirection(item.id));
                      applyDocumentDirection(item.id);
                    }}
                  >
                    {Icon ? <Icon /> : null}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        <div className="dash-customise-footer">
          <button
            type="button"
            className="dash-customise-reset"
            onClick={handleResetDefaults}
          >
            Reset to Defaults
          </button>
        </div>
      </aside>
    </>
  );
}
