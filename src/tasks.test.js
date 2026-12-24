import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanTasks, filterTasks, nextColumn, removeTask, restoreTask, updateTask } from "./tasks.js";

const a = { id: "a", title: "Write tests", notes: "", priority: "high", status: "todo" };
const b = { id: "b", title: "Fix layout", notes: "phone", priority: "low", status: "doing" };
const c = { id: "c", title: "Ship it", notes: "", priority: "high", status: "done" };

test("a task moves through the columns and back to the start", () => {
  assert.equal(nextColumn("todo").status, "doing");
  assert.equal(nextColumn("doing").status, "done");
  assert.equal(nextColumn("done").status, "todo");
});

test("saving an edit keeps the column the task was moved to", () => {
  const moved = updateTask([a, b], "a", { status: "doing" });
  const saved = updateTask(moved, "a", { title: "Write more tests", notes: "", priority: "low" });
  assert.equal(saved[0].status, "doing");
  assert.equal(saved[0].title, "Write more tests");
  assert.equal(saved[1], b);
});

test("undo puts a deleted task back in the same place", () => {
  const tasks = [a, b, c];
  assert.deepEqual(restoreTask(removeTask(tasks, "b"), b, 1), tasks);
  assert.deepEqual(restoreTask(removeTask(tasks, "c"), c, 2), tasks);
});

test("undo still works when the list got shorter, and never makes a copy", () => {
  assert.deepEqual(restoreTask([], c, 2), [c]);
  assert.deepEqual(restoreTask([a, b], b, 0), [a, b]);
});

test("search ignores case and outer spaces and combines with the priority filter", () => {
  assert.deepEqual(filterTasks([a, b, c], "  WRITE ", "all"), [a]);
  assert.deepEqual(filterTasks([a, b, c], "", "high"), [a, c]);
  assert.deepEqual(filterTasks([a, b, c], "layout", "high"), []);
});

test("saved data that is not a list is rejected", () => {
  for (const bad of [null, {}, "text", 7]) assert.equal(cleanTasks(bad), null);
  assert.deepEqual(cleanTasks([]), []);
});

test("broken saved tasks are dropped and missing fields are filled in", () => {
  const stored = [a, null, 3, { id: "x" }, { ...b, status: "gone" }, a, { id: "d", title: "Old", status: "todo", priority: "toString" }];
  assert.deepEqual(cleanTasks(stored), [
    a,
    { id: "d", title: "Old", notes: "", priority: "medium", status: "todo" },
  ]);
});
