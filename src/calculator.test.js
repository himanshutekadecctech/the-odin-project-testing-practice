import calculator from "./calculator.js";

describe("calculator.add", () => {
  test("adds two positive numbers", () => {
    expect(calculator.add(2, 3)).toBe(5);
  });

  test("adds negative numbers", () => {
    expect(calculator.add(-2, -3)).toBe(-5);
  });

  test("adds decimals", () => {
    expect(calculator.add(0.1, 0.2)).toBeCloseTo(0.3);
  });
});

describe("calculator.subtract", () => {
  test("subtracts two numbers", () => {
    expect(calculator.subtract(9, 4)).toBe(5);
  });

  test("returns a negative result when needed", () => {
    expect(calculator.subtract(4, 9)).toBe(-5);
  });
});

describe("calculator.multiply", () => {
  test("multiplies two numbers", () => {
    expect(calculator.multiply(3, 4)).toBe(12);
  });

  test("returns zero when multiplying by zero", () => {
    expect(calculator.multiply(3, 0)).toBe(0);
  });

  test("handles a negative factor", () => {
    expect(calculator.multiply(-3, 4)).toBe(-12);
  });
});

describe("calculator.divide", () => {
  test("divides two numbers", () => {
    expect(calculator.divide(12, 4)).toBe(3);
  });

  test("returns a decimal result", () => {
    expect(calculator.divide(7, 2)).toBe(3.5);
  });

  test("returns Infinity when dividing by zero", () => {
    expect(calculator.divide(5, 0)).toBe(Infinity);
  });
});
