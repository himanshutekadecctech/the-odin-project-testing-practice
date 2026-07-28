import reverseString from "./reverseString.js";

describe("reverseString", () => {
  test("reverses a word", () => {
    expect(reverseString("hello")).toBe("olleh");
  });

  test("reverses a sentence including spaces", () => {
    expect(reverseString("hello there")).toBe("ereht olleh");
  });

  test("handles a palindrome", () => {
    expect(reverseString("racecar")).toBe("racecar");
  });

  test("returns an empty string unchanged", () => {
    expect(reverseString("")).toBe("");
  });

  test("keeps punctuation in the reversed position", () => {
    expect(reverseString("hi!")).toBe("!ih");
  });
});
