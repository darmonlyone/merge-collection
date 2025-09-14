import { merge } from "../src/merge";

describe("merge function", () => {
  it("merges three collections into ascending order", () => {
    const c1 = [9, 7, 5, 3]; // max → min
    const c2 = [1, 4, 8]; // min → max
    const c3 = [0, 2, 6]; // min → max

    const result = merge(c1, c2, c3);
    expect(result).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it("works with all empty arrays", () => {
    const result = merge([], [], []);
    expect(result).toEqual([]);
  });

  it("works with c1 empty arrays", () => {
    const result = merge([], [1, 3], [2]);
    expect(result).toEqual([1, 2, 3]);
  });

  it("works with c2 empty arrays", () => {
    const result = merge([4], [], [2]);
    expect(result).toEqual([2, 4]);
  });

  it("works with c3 empty arrays", () => {
    const result = merge([4], [1, 3], []);
    expect(result).toEqual([1, 3, 4]);
  });
});
