export const monthlyGoalsStyles = {
  title: {
    margin: 0,
    fontSize: "0.95rem",
    fontWeight: 700,
    color: "var(--foreground)",
    letterSpacing: "-0.02em",
  },
  subtitle: {
    margin: "0.2rem 0 0",
    fontSize: "0.74rem",
    color: "var(--label)",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
    flex: 1,
    justifyContent: "space-evenly",
  },
  item: {
    display: "flex",
    flexDirection: "column",
    gap: "0.3rem",
  },
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "0.55rem",
  },
  label: {
    margin: 0,
    fontSize: "0.78rem",
    fontWeight: 600,
    color: "var(--foreground)",
  },
  percent: {
    margin: 0,
    fontSize: "0.74rem",
    fontWeight: 700,
  },
  track: {
    width: "100%",
    height: 6,
    borderRadius: 999,
    background: "var(--card-muted)",
    border: "1px solid var(--border)",
    overflow: "hidden",
  },
  meta: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "0.5rem",
    margin: 0,
    fontSize: "0.68rem",
    color: "var(--label)",
  },
};

export const monthlyGoalsClassNames = {
  card: "od-monthly-goals",
  fill: "od-goal-fill",
  item: "od-goal-item",
};

export const monthlyGoalsCss = `
.od-monthly-goals {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  padding: 0.95rem 1rem;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  min-width: 0;
  transition:
    border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    color 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.od-monthly-goals:hover {
  border-color: color-mix(in srgb, var(--accent) 20%, var(--border));
  box-shadow:
    0 4px 6px -1px rgba(0, 0, 0, 0.25),
    0 2px 4px -2px rgba(0, 0, 0, 0.2);
}

.od-goal-item {
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.od-goal-item:hover {
  transform: translateX(2px);
}

.od-goal-fill {
  height: 100%;
  border-radius: 999px;
  transform-origin: left center;
  transform: scaleX(0);
  animation: odGoalFill 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.od-monthly-goals:hover .od-goal-fill {
  filter: brightness(1.08);
}

@keyframes odGoalFill {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

@media (prefers-reduced-motion: reduce) {
  .od-goal-fill {
    animation: none !important;
    transform: scaleX(1) !important;
  }
}
`;
