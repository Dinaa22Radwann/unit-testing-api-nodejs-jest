const log = require("../utils/logger");

jest.mock("../utils/logger", () => {
  return jest.fn(() => "mocked value");
});

test("mock logger function", () => {
  const result = log("hello");

  expect(log).toHaveBeenCalled();
  expect(result).toBe("mocked value");
});