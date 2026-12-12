export const taskUpdateClassNames = {
  card: "hr-task-card",
  header: "hr-task-header",
  title: "hr-task-title",
  actions: "hr-task-actions",
  viewAllBtn: "hr-task-view-all",
  newTaskBtn: "hr-task-new-btn",
  addForm: "hr-task-add-form",
  addInput: "hr-task-add-input",
  addSubmit: "hr-task-add-submit",
  list: "hr-task-list",
  listScrolling: "hr-task-list is-scrolling",
  row: "hr-task-row",
  rowHighlighted: "hr-task-row is-highlighted",
  grip: "hr-task-grip",
  checkbox: "hr-task-checkbox",
  checkboxChecked: "hr-task-checkbox is-checked",
  checkboxAccent: "hr-task-checkbox is-accent",
  checkboxGreen: "hr-task-checkbox is-green",
  textWrap: "hr-task-text-wrap",
  taskTitle: "hr-task-name",
  taskTitleDone: "hr-task-name is-done",
  taskTitleGreen: "hr-task-name is-green",
  time: "hr-task-time",
  deleteBtn: "hr-task-delete-btn",
};

export const taskUpdateCss = `
.hr-task-card {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  padding: 1.15rem 1.2rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--card);
  min-width: 0;
}

.hr-task-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.hr-task-title {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: -0.01em;
}

.hr-task-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.hr-task-view-all {
  border: none;
  background: transparent;
  color: var(--accent);
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  transition: opacity 0.15s ease;
}

.hr-task-view-all:hover {
  opacity: 0.8;
}

.hr-task-new-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  height: 32px;
  padding: 0 0.75rem;
  border-radius: 8px;
  border: 1px solid color-mix(in srgb, var(--accent) 40%, var(--border));
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  color: var(--accent);
  font: inherit;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease;
}

.hr-task-new-btn:hover {
  background: color-mix(in srgb, var(--accent) 18%, transparent);
}

.hr-task-add-form {
  display: flex;
  gap: 0.5rem;
}

.hr-task-add-input {
  flex: 1;
  min-width: 0;
  height: 36px;
  padding: 0 0.75rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--card-muted);
  color: var(--foreground);
  font: inherit;
  font-size: 0.8rem;
  outline: none;
}

.hr-task-add-input:focus {
  border-color: var(--accent);
}

.hr-task-add-submit {
  height: 36px;
  padding: 0 0.85rem;
  border: none;
  border-radius: 8px;
  background: var(--accent);
  color: #ffffff;
  font: inherit;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
}

.hr-task-list {
  list-style: none;
  margin: 0;
  padding: 0 0.25rem 0 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  max-height: 295px;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}

.hr-task-list.is-scrolling {
  scrollbar-color: color-mix(in srgb, var(--label) 35%, var(--card-muted)) transparent;
}

.hr-task-list::-webkit-scrollbar {
  width: 6px;
}

.hr-task-list::-webkit-scrollbar-track {
  background: transparent;
}

.hr-task-list::-webkit-scrollbar-thumb {
  background: transparent;
  border-radius: 999px;
}

.hr-task-list.is-scrolling::-webkit-scrollbar-thumb {
  background: color-mix(in srgb, var(--label) 35%, var(--card-muted));
}

.hr-task-list.is-scrolling::-webkit-scrollbar-thumb:hover {
  background: color-mix(in srgb, var(--label) 50%, var(--card-muted));
}

.hr-task-row {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.62rem 0.7rem;
  border-radius: 9px;
  transition: background 0.15s ease;
}

.hr-task-row.is-highlighted,
.hr-task-row:hover {
  background: color-mix(in srgb, var(--card-muted) 65%, transparent);
}

.hr-task-grip {
  color: var(--label);
  opacity: 0.65;
  display: inline-flex;
  flex-shrink: 0;
  letter-spacing: -1px;
  font-size: 0.85rem;
}

.hr-task-checkbox {
  width: 18px;
  height: 18px;
  border-radius: 5px;
  border: 1.5px solid var(--border);
  background: transparent;
  color: #ffffff;
  display: grid;
  place-items: center;
  padding: 0;
  cursor: pointer;
  flex-shrink: 0;
  font-size: 0.7rem;
  font-weight: 700;
  transition: background 0.15s ease, border-color 0.15s ease;
}

.hr-task-checkbox.is-checked {
  border-color: var(--label);
  background: var(--label);
  color: var(--card);
}

.hr-task-checkbox.is-accent {
  border-color: var(--accent);
  background: var(--accent);
}

.hr-task-checkbox.is-green {
  border-color: #22c55e;
  background: #22c55e;
}

.hr-task-text-wrap {
  display: flex;
  align-items: baseline;
  gap: 0.45rem;
  min-width: 0;
  flex: 1;
  flex-wrap: wrap;
}

.hr-task-name {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--foreground);
}

.hr-task-name.is-done {
  text-decoration: line-through;
  color: var(--label);
}

.hr-task-name.is-green {
  color: #22c55e;
}

.hr-task-time {
  font-size: 0.74rem;
  color: var(--label);
  white-space: nowrap;
}

.hr-task-delete-btn {
  border: none;
  background: transparent;
  color: var(--label);
  width: 26px;
  height: 26px;
  border-radius: 6px;
  display: grid;
  place-items: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: color 0.15s ease, background 0.15s ease;
}

.hr-task-delete-btn:hover {
  color: #ef4444;
  background: color-mix(in srgb, #ef4444 12%, transparent);
}
`;
