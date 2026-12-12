"use client";

import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { setSelectedOption } from "@/redux/Sidebar/slice";
import { HR_INITIAL_TASKS } from "@/utils/staticData";
import {
  taskUpdateClassNames as classNames,
  taskUpdateCss,
} from "./style";

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const getCheckboxClassName = (task) => {
  if (!task.completed) return classNames.checkbox;
  if (task.variant === "accent") return classNames.checkboxAccent;
  if (task.variant === "green") return classNames.checkboxGreen;
  return classNames.checkboxChecked;
};

const getTitleClassName = (task) => {
  if (!task.completed) return classNames.taskTitle;
  if (task.variant === "green") return classNames.taskTitleGreen;
  if (task.variant === "muted") return classNames.taskTitleDone;
  return classNames.taskTitle;
};

const TaskUpdate = () => {
  const dispatch = useDispatch();
  const [tasks, setTasks] = useState(HR_INITIAL_TASKS);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState("");
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const handleListScroll = () => {
    setIsScrolling(true);
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = setTimeout(() => {
      setIsScrolling(false);
    }, 700);
  };

  const handleToggle = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
              variant: task.variant === "default" ? "accent" : task.variant,
            }
          : task,
      ),
    );
  };

  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleAddTask = (event) => {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;

    setTasks((prev) => [
      {
        id: `task-${Date.now()}`,
        title,
        time: "Just now",
        completed: false,
        variant: "default",
        highlighted: false,
      },
      ...prev,
    ]);
    setDraft("");
    setAdding(false);
  };

  return (
    <section className={classNames.card} aria-labelledby="hr-task-update-title">
      <style>{taskUpdateCss}</style>

      <header className={classNames.header}>
        <h2 id="hr-task-update-title" className={classNames.title}>
          Task Update
        </h2>

        <div className={classNames.actions}>
          <button
            type="button"
            className={classNames.viewAllBtn}
            onClick={() => dispatch(setSelectedOption("hr-task-management"))}
          >
            View All
          </button>

          <button
            type="button"
            className={classNames.newTaskBtn}
            onClick={() => setAdding((prev) => !prev)}
          >
            <span aria-hidden="true">+</span>
            <span>New Task</span>
          </button>
        </div>
      </header>

      {adding ? (
        <form className={classNames.addForm} onSubmit={handleAddTask}>
          <input
            type="text"
            className={classNames.addInput}
            placeholder="Enter task title..."
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            autoFocus
          />
          <button type="submit" className={classNames.addSubmit}>
            Add
          </button>
        </form>
      ) : null}

      <ul
        className={isScrolling ? classNames.listScrolling : classNames.list}
        onScroll={handleListScroll}
      >
        {tasks.map((task) => (
          <li
            key={task.id}
            className={
              task.highlighted ? classNames.rowHighlighted : classNames.row
            }
          >
            <span className={classNames.grip} aria-hidden="true">
              ⋮⋮
            </span>

            <button
              type="button"
              role="checkbox"
              aria-checked={task.completed}
              aria-label={task.title}
              className={getCheckboxClassName(task)}
              onClick={() => handleToggle(task.id)}
            >
              {task.completed ? "✓" : null}
            </button>

            <div className={classNames.textWrap}>
              <span className={getTitleClassName(task)}>{task.title}</span>
              <span className={classNames.time}>{task.time}</span>
            </div>

            <button
              type="button"
              className={classNames.deleteBtn}
              aria-label={`Delete ${task.title}`}
              onClick={() => handleDelete(task.id)}
            >
              <TrashIcon />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default TaskUpdate;
