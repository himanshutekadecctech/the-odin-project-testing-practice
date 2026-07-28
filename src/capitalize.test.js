import capitalize from "./capitalize.js";

describe("capitalize", () => {
  test("capitalizes the first character", () => {
    expect(capitalize("hello")).toBe("Hello");
  });

  test("leaves an already capitalized string alone", () => {
    expect(capitalize("Hello")).toBe("Hello");
  });

  test("does not change the rest of the string", () => {
    expect(capitalize("hELLO there")).toBe("HELLO there");
  });

  test("handles a single character", () => {
    expect(capitalize("a")).toBe("A");
  });

  test("returns an empty string unchanged", () => {
    expect(capitalize("")).toBe("");
  });

  test("leaves a leading non-letter unchanged", () => {
    expect(capitalize("1st place")).toBe("1st place");
  });
});
