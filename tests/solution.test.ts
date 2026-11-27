import { describe, it, expect } from "vitest";
import { merge } from "../src/solution";

describe("merge", () => {
  it("merges three collections in ascending order", () => {
    expect(merge([1, 6, 7], [2, 5, 8], [9, 4, 3]))
      .toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it("returns empty array when all collections are empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it("works when some collections are empty", () => {
    expect(merge([1, 3], [], [4, 2])).toEqual([1, 2, 3, 4]);
  });

  it("works when only one collection has data", () => {
    expect(merge([], [], [5, 3, 1])).toEqual([1, 3, 5]);
  });

  it("handles duplicate values", () => {
    expect(merge([1, 2, 2], [2, 3], [3, 2, 1]))
      .toEqual([1, 1, 2, 2, 2, 2, 3, 3]);
  });

  it("handles zero", () => {
    expect(merge([0, 1], [0, 2], [2, 0])).toEqual([0, 0, 0, 1, 2, 2]);
  });

  it("handles collections with different lengths", () => {
    expect(merge([1], [2, 4, 6, 8, 10], [9, 7]))
      .toEqual([1, 2, 4, 6, 7, 8, 9, 10]);
  });

  it("does not modify the input collections", () => {
    const c1 = [1, 4];
    const c2 = [2, 5];
    const c3 = [6, 3];
    merge(c1, c2, c3);
    expect(c1).toEqual([1, 4]);
    expect(c2).toEqual([2, 5]);
    expect(c3).toEqual([6, 3]);
  });
});