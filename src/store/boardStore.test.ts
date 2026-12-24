import { beforeEach, describe, expect, it } from "vitest";

import type { Task } from "../types/kanban";

import { useBoardStore } from "./boardStore";

const baseState = {
  columns: [
    { id: "todo", title: "To Do" },
    { id: "done", title: "Done" },
  ],
  tasks: [
    {
      id: "task-1",
      title: "First task",
      description: "Description",
      priority: "low" as const,
      columnId: "todo",
    },
  ],
};

const newTask: Task = {
  id: "task-2",
  title: "Second task",
  description: "Description",
  priority: "high",
  columnId: "todo",
};

describe("useBoardStore", () => {
  beforeEach(() => {
    localStorage.clear();
    useBoardStore.setState(baseState);
  });

  it("adds a task", () => {
    useBoardStore.getState().addTask(newTask);
    expect(useBoardStore.getState().tasks).toHaveLength(2);
    expect(useBoardStore.getState().tasks[1]).toEqual(newTask);
  });

  it("updates a task", () => {
    useBoardStore.getState().updateTask({ ...baseState.tasks[0], title: "Updated" });
    expect(useBoardStore.getState().tasks[0].title).toBe("Updated");
  });

  it("deletes a task", () => {
    useBoardStore.getState().deleteTask("task-1");
    expect(useBoardStore.getState().tasks).toHaveLength(0);
  });

  it("moves a task to another column", () => {
    useBoardStore.getState().moveTask("task-1", "done");
    expect(useBoardStore.getState().tasks[0].columnId).toBe("done");
  });

  it("adds, updates and deletes a column", () => {
    useBoardStore.getState().addColumn({ id: "review", title: "Review" });
    expect(useBoardStore.getState().columns.map((c) => c.id)).toContain("review");

    useBoardStore.getState().updateColumn({ id: "review", title: "Code Review" });
    expect(useBoardStore.getState().columns.find((c) => c.id === "review")?.title).toBe("Code Review");

    useBoardStore.getState().deleteColumn("review");
    expect(useBoardStore.getState().columns.map((c) => c.id)).not.toContain("review");
  });

  it("persists changes to localStorage", () => {
    useBoardStore.getState().addTask(newTask);
    const stored = JSON.parse(localStorage.getItem("taskflow-board") ?? "null");
    expect(stored.tasks).toHaveLength(2);
  });
});
