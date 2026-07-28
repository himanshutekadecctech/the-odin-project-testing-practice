import caesarCipher from "./caesarCipher.js";

describe("caesarCipher", () => {
  test("shifts letters by the given factor", () => {
    expect(caesarCipher("abc", 3)).toBe("def");
  });

  test("wraps from z back to a", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
  });

  test("preserves the case of each letter", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
  });

  test("leaves punctuation and spaces unchanged", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
  });

  test("returns the same string with a shift of 0", () => {
    expect(caesarCipher("hello", 0)).toBe("hello");
  });

  test("handles a shift larger than the alphabet", () => {
    expect(caesarCipher("abc", 29)).toBe("def");
  });

  test("handles a negative shift", () => {
    expect(caesarCipher("def", -3)).toBe("abc");
  });

  test("returns an empty string unchanged", () => {
    expect(caesarCipher("", 3)).toBe("");
  });
});
