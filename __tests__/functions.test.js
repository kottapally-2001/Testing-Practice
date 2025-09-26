import { capitalize, reverseString, calculator, caesarCipher, analyzeArray } from "../src/functions.js";

describe("capitalize", () => {
  test("capitalizes first character", () => {
    expect(capitalize("hello")).toBe("Hello");
  });
});

describe("reverseString", () => {
  test("reverses a string", () => {
    expect(reverseString("hello")).toBe("olleh");
  });
});

describe("calculator", () => {
  test("adds numbers", () => {
    expect(calculator.add(2, 3)).toBe(5);
  });
  test("throws on divide by zero", () => {
    expect(() => calculator.divide(5, 0)).toThrow("Division by zero");
  });
});

describe("caesarCipher", () => {
  test("wraps z to a", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
  });
  test("preserves case", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
  });
});

describe("analyzeArray", () => {
  test("returns average, min, max, length", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6
    });
  });
});
