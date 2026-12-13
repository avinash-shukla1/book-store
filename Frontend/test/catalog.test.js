import test from "node:test";
import assert from "node:assert/strict";
import { filterBooks, samples } from "../src/catalog.js";
test("supports title, author, genre and free filters", () => {
  assert.equal(filterBooks(samples, "ORCHARD", "Fiction").length, 1);
  assert.equal(filterBooks(samples, " arun ", "Free").length, 1);
  assert.equal(filterBooks(samples, "Night Garden", "Design").length, 0);
  assert.equal(
    filterBooks([{ name: "Old", category: "free" }], "", "Free").length,
    1,
  );
});
