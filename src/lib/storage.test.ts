import { beforeEach, describe, expect, it } from "vitest";

import { clearBoard, loadBoard, saveBoard } from "./storage";

const board = {
  columns: [{ id: "todo", title: "To Do" }],
  tasks: [
    {
      id: "task-1",
      title: "Task",
      description: "Description",
      priority: "high" as const,
      columnId: "todo",
    },
  ],
};

describe("storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns null when nothing is stored", () => {
    expect(loadBoard()).toBeNull();
  });

  it("returns null when stored value is not valid JSON", () => {
    localStorage.setItem("taskflow-board", "{not json");
    expect(loadBoard()).toBeNull();
  });

  it("returns null when stored value has wrong shape", () => {
    localStorage.setItem("taskflow-board", JSON.stringify({ columns: [] }));
    expect(loadBoard()).toBeNull();
  });

  it("saves and loads a board", () => {
    saveBoard(board);
    expect(loadBoard()).toEqual(board);
  });

  it("clearBoard removes stored board", () => {
    saveBoard(board);
    clearBoard();
    expect(loadBoard()).toBeNull();
  });
});
