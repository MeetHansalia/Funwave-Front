export const hrAttendanceClassNames = {
  content: "dash-content hr-attendance-page",
  header: "hr-att-header",
  headerLeft: "hr-att-header-left",
  heading: "hr-att-heading",
  addBtn: "hr-att-add-btn",
  addBtnPlus: "hr-att-add-btn-plus",
  grid: "hr-att-grid",
};

export const hrAttendanceCss = `
.hr-attendance-page {
  padding: 1rem 1.1rem 1.25rem !important;
  margin: 0.85rem 1rem 1rem !important;
  overflow: visible !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  border-radius: 0 !important;
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.hr-att-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  opacity: 0;
  translate: 0 10px;
  animation: hrAttFadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.hr-att-header-left {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.hr-att-heading {
  margin: 0;
  font-size: clamp(1.45rem, 2.2vw, 1.8rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--foreground);
  line-height: 1.15;
}

.hr-att-add-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  height: 40px;
  padding: 0 1.15rem;
  border: none;
  border-radius: 10px;
  background: var(--accent);
  color: #ffffff;
  font: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 16px color-mix(in srgb, var(--accent) 30%, transparent);
  transition: background 0.15s ease, transform 0.15s ease;
}

.hr-att-add-btn:hover {
  background: var(--accent-hover);
}

.hr-att-add-btn:active {
  transform: translateY(1px);
}

.hr-att-add-btn-plus {
  font-size: 1.05rem;
  line-height: 1;
}

.hr-att-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.85fr) minmax(260px, 0.85fr);
  gap: 0.85rem;
  align-items: stretch;
  opacity: 0;
  translate: 0 12px;
  animation: hrAttFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.08s forwards;
}

@keyframes hrAttFadeUp {
  from {
    opacity: 0;
    translate: 0 14px;
  }
  to {
    opacity: 1;
    translate: 0 0;
  }
}

@media (max-width: 1100px) {
  .hr-att-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hr-att-header,
  .hr-att-grid {
    animation: none !important;
    opacity: 1 !important;
    translate: 0 0 !important;
  }
}
`;

