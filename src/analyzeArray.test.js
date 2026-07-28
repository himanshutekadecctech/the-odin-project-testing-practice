import analyzeArray from "./analyzeArray.js";

describe("analyzeArray", () => {
  test("returns average, min, max and length", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });

  test("handles a single element", () => {
    expect(analyzeArray([5])).toEqual({
      average: 5,
      min: 5,
      max: 5,
      length: 1,
    });
  });

  test("handles negative numbers", () => {
    expect(analyzeArray([-4, 0, 4])).toEqual({
      average: 0,
      min: -4,
      max: 4,
      length: 3,
    });
  });

  test("returns a decimal average", () => {
    expect(analyzeArray([1, 2]).average).toBe(1.5);
  });
});
