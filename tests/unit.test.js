const { sum, multiply } = require("../utils/math");

test("sum numbers", () => {
  expect(sum(2, 3)).toBe(5);
});

test("sum throws error on invalid input", () => {
  expect(() => sum("2", 3)).toThrow();
});

test("multiply numbers", () => {
  expect(multiply(2, 3)).toBe(6);
});