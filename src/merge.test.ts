import { merge } from "./merge";

describe("merge(collection_1, collection_2, collection_3)", () => {
  // ────────────────────────────────────────────
  // Basic / Happy-path cases
  // ────────────────────────────────────────────

  it("should merge three simple arrays into a sorted result", () => {
    const c1 = [1, 3, 5];       // ascending
    const c2 = [6, 4, 2];       // descending
    const c3 = [0, 7, 8];       // ascending

    expect(merge(c1, c2, c3)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  });

  it("should handle arrays of different lengths", () => {
    const c1 = [1, 5, 10, 15];  // 4 elements
    const c2 = [20, 12];        // 2 elements
    const c3 = [3];             // 1 element

    expect(merge(c1, c2, c3)).toEqual([1, 3, 5, 10, 12, 15, 20]);
  });

  it("should handle duplicate values across arrays", () => {
    const c1 = [1, 3, 5];
    const c2 = [5, 3, 1];
    const c3 = [1, 3, 5];

    expect(merge(c1, c2, c3)).toEqual([1, 1, 1, 3, 3, 3, 5, 5, 5]);
  });

  // ────────────────────────────────────────────
  // Edge cases: empty arrays
  // ────────────────────────────────────────────

  it("should return empty array when all inputs are empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it("should handle collection_1 being empty", () => {
    const c2 = [9, 5, 2];
    const c3 = [1, 4, 7];

    expect(merge([], c2, c3)).toEqual([1, 2, 4, 5, 7, 9]);
  });

  it("should handle collection_2 being empty", () => {
    const c1 = [1, 3, 5];
    const c3 = [2, 4, 6];

    expect(merge(c1, [], c3)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("should handle collection_3 being empty", () => {
    const c1 = [1, 3, 5];
    const c2 = [6, 4, 2];

    expect(merge(c1, c2, [])).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("should handle two arrays being empty", () => {
    expect(merge([], [], [3, 5, 7])).toEqual([3, 5, 7]);
    expect(merge([1, 2], [], [])).toEqual([1, 2]);
    expect(merge([], [9, 6, 3], [])).toEqual([3, 6, 9]);
  });

  // ────────────────────────────────────────────
  // Edge cases: single-element arrays
  // ────────────────────────────────────────────

  it("should handle single-element arrays", () => {
    expect(merge([2], [3], [1])).toEqual([1, 2, 3]);
  });

  // ────────────────────────────────────────────
  // Boundary: zero values
  // ────────────────────────────────────────────

  it("should handle arrays starting with zero", () => {
    const c1 = [0, 2, 4];
    const c2 = [5, 3, 0];
    const c3 = [0, 1, 6];

    expect(merge(c1, c2, c3)).toEqual([0, 0, 0, 1, 2, 3, 4, 5, 6]);
  });

  it("should handle all-zeros", () => {
    expect(merge([0, 0], [0, 0], [0, 0])).toEqual([0, 0, 0, 0, 0, 0]);
  });

  // ────────────────────────────────────────────
  // Large values
  // ────────────────────────────────────────────

  it("should handle large numbers", () => {
    const c1 = [100, 200, 300];
    const c2 = [500, 400, 150];
    const c3 = [50, 250, 600];

    expect(merge(c1, c2, c3)).toEqual([50, 100, 150, 200, 250, 300, 400, 500, 600]);
  });

  // ────────────────────────────────────────────
  // Verify no sort function is used
  // ────────────────────────────────────────────

  it("should not call Array.prototype.sort", () => {
    const sortSpy = jest.spyOn(Array.prototype, "sort");

    merge([1, 3], [4, 2], [5, 6]);

    expect(sortSpy).not.toHaveBeenCalled();
    sortSpy.mockRestore();
  });

  // ────────────────────────────────────────────
  // Larger dataset
  // ────────────────────────────────────────────

  it("should correctly merge larger arrays", () => {
    // collection_1: ascending 0, 10, 20, ..., 90
    const c1: number[] = [];
    for (let i = 0; i <= 90; i += 10) c1.push(i);

    // collection_2: descending 95, 85, 75, ..., 5
    const c2: number[] = [];
    for (let i = 95; i >= 5; i -= 10) c2.push(i);

    // collection_3: ascending 2, 12, 22, ..., 92
    const c3: number[] = [];
    for (let i = 2; i <= 92; i += 10) c3.push(i);

    const result = merge(c1, c2, c3);

    // Verify ascending order manually (no sort!)
    for (let i = 1; i < result.length; i++) {
      expect(result[i]).toBeGreaterThanOrEqual(result[i - 1]);
    }

    // Verify total count
    expect(result.length).toBe(c1.length + c2.length + c3.length);
  });
});
